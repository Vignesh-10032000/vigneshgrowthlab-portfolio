import assert from 'node:assert/strict';
import { test } from 'node:test';
import { changedPages, isCanonicalUrl, KEY, KEY_LOCATION, MANIFEST_FILE, ORIGIN, productionBuild,
  scheduledDeploy, SITE_ID, successfulDeploy, VERSION } from '../../netlify/indexnow/manifest.mjs';
import { reconcile, STATE_KEY } from '../../netlify/indexnow/reconcile.mjs';
import { ENDPOINT, submitBatch } from '../../netlify/indexnow/submit.mjs';

const home = ORIGIN + '/';
const old = ORIGIN + '/old/';
const added = ORIGIN + '/added/';
const service = ORIGIN + '/services/example/';
const first = { id: 'a'.repeat(24), commit: 'b'.repeat(40) };
const second = { id: 'c'.repeat(24), commit: 'd'.repeat(40) };
const third = { id: 'e'.repeat(24), commit: 'f'.repeat(40) };
const productionEvent = {
  siteId: SITE_ID, context: 'production', branch: 'main', state: 'ready', manual: false,
  publishedAt: '2026-11-29T00:00:00Z', id: second.id, commitRef: second.commit,
};

function manifest(candidate, pages) {
  return { version: VERSION, deployId: candidate.id, commit: candidate.commit, pages };
}

function harness() {
  let entry;
  let writes = 0;
  let currentTime = Date.parse('2026-11-29T00:00:00Z');
  const world = {
    live: manifest(first, { [home]: '1'.repeat(64), [old]: '2'.repeat(64), [service]: '3'.repeat(64) }),
    key: KEY, mode: 'submit', posts: [], logs: [], response: () => new Response(null, { status: 200 }),
    advance: ms => { currentTime += ms; },
    state: () => structuredClone(entry?.data),
  };
  const store = {
    async getWithMetadata(key) {
      assert.equal(key, STATE_KEY);
      return structuredClone(entry ?? null);
    },
    async setJSON(key, value, condition) {
      assert.equal(key, STATE_KEY);
      const matches = condition.onlyIfNew ? !entry : entry?.etag === condition.onlyIfMatch;
      if (!matches) return { modified: false };
      world.beforeWrite?.(value);
      const etag = `"${++writes}"`;
      entry = { data: structuredClone(value), etag };
      return { modified: true, etag };
    },
  };
  world.run = candidate => reconcile(candidate, {
    mode: world.mode,
    openStore: () => store,
    now: () => currentTime,
    log: entry => world.logs.push(entry),
    fetch: async (url, options) => {
      assert.equal(options.redirect, 'error');
      if (url === `${ORIGIN}/${MANIFEST_FILE}`) return Response.json(world.live);
      if (url === KEY_LOCATION) {
        const response = new Response(world.key, { headers: { 'content-type': world.keyType ?? 'text/plain; charset=utf-8' } });
        world.afterKey?.();
        return response;
      }
      assert.equal(url, ENDPOINT);
      assert.equal(options.method, 'POST');
      assert.equal(options.headers['content-type'], 'application/json; charset=utf-8');
      world.posts.push(JSON.parse(options.body));
      return world.response();
    },
  });
  world.change = (candidate = second) => {
    world.live = manifest(candidate, { [home]: '4'.repeat(64), [added]: '5'.repeat(64), [service]: '3'.repeat(64) });
  };
  return world;
}

test('rejects noncanonical URL variants, asset paths and non-production deploys', () => {
  for (const url of [home, service]) assert.equal(isCanonicalUrl(url), true, url);
  for (const url of [
    'http://localhost:4173/', 'https://deploy-preview-1--vigneshgrowthlab.netlify.app/',
    'https://aaaaaaaaaaaaaaaaaaaaaaaa--vigneshgrowthlab.netlify.app/', 'http://vigneshgrowthlab.dev/',
    'https://www.vigneshgrowthlab.dev/', 'https://vigneshgrowthlab.dev:443/',
    `${ORIGIN}.example.com/`, `${home}?x=1`, `${home}#contact`, `${home}\n`, service.slice(0, -1),
    `${home}foo/../`, `${home}services/%65xample/`, `${home}docs.pdf`, `${home}images/example/`,
    `${home}indexnow-manifest.json`, KEY_LOCATION, `${home}assets/bundle.js`, `${home}fonts/file.woff2`,
  ]) assert.equal(isCanonicalUrl(url), false, url);

  const env = { NETLIFY: 'true', CONTEXT: 'production', BRANCH: 'main', SITE_ID, DEPLOY_ID: first.id, COMMIT_REF: first.commit };
  assert.deepEqual(productionBuild(env), { version: VERSION, deployId: first.id, commit: first.commit });
  assert.equal(productionBuild({ ...env, CONTEXT: 'deploy-preview' }), null);
  assert.equal(productionBuild({ ...env, BRANCH: 'feature' }), null);
  assert.equal(productionBuild({ ...env, SITE_ID: 'different' }), null);

  assert.deepEqual(successfulDeploy({ deploy: productionEvent }), second);
  for (const override of [
    { state: 'error' }, { publishedAt: null }, { context: 'deploy-preview' }, { context: 'branch-deploy' },
    { branch: 'feature' }, { manual: true }, { siteId: 'different' },
  ]) assert.equal(successfulDeploy({ deploy: { ...productionEvent, ...override } }), null);
  assert.deepEqual(scheduledDeploy({ site: { id: SITE_ID }, deploy: { ...productionEvent, published: true } }), { id: second.id });
  assert.equal(scheduledDeploy({ site: { id: SITE_ID }, deploy: { ...productionEvent, published: false } }), null);
});

test('initializes the verified baseline, submits only added, changed and deleted URLs and deduplicates a replay', async () => {
  const world = harness();
  await world.run(first);
  assert.equal(world.posts.length, 0);
  assert.equal(world.logs.at(-1).outcome, 'baseline_initialized');
  world.change();
  assert.deepEqual(changedPages(world.state().pages, world.live.pages), [
    { url: home, type: 'updated' }, { url: added, type: 'added' }, { url: old, type: 'deleted' },
  ]);
  await world.run(successfulDeploy({ deploy: productionEvent }));
  await world.run(second);
  world.live = manifest(third, world.live.pages);
  await world.run(third);
  assert.deepEqual(world.posts, [{ host: 'vigneshgrowthlab.dev', key: KEY, keyLocation: KEY_LOCATION, urlList: [home, added, old] }]);
  assert.deepEqual(world.state().pages, world.live.pages);
  assert.equal(world.state().deployId, third.id);
  assert.equal(world.state().lastResult.status, 200);
});

test('reports shared rendered content changes and observe mode preserves the submission baseline', async () => {
  const world = harness();
  world.mode = 'observe';
  await world.run(first);
  world.live = manifest(second, { ...world.live.pages, [home]: '7'.repeat(64), [service]: '8'.repeat(64) });
  await world.run(second);
  assert.deepEqual(world.logs.at(-1).changes, [{ url: home, type: 'updated' }, { url: service, type: 'updated' }]);
  assert.equal(world.state().deployId, first.id);
  assert.equal(world.posts.length, 0);
  world.mode = 'submit';
  world.response = () => new Response(null, { status: 202 });
  await world.run(second);
  await world.run(second);
  assert.deepEqual(world.posts[0].urlList, [home, service]);
  assert.equal(world.posts.length, 1);
  assert.equal(world.logs.at(-1).outcome, 'key_validation_pending');
});

test('rejects preview, failed, unpublished, superseded and mismatched deployments', async () => {
  const world = harness();
  await world.run(first);
  world.change();
  for (const event of [{ context: 'deploy-preview' }, { state: 'error' }, { publishedAt: null }]) {
    await world.run(successfulDeploy({ deploy: { ...productionEvent, ...event } }));
  }
  await world.run(first);
  await world.run({ ...second, commit: first.commit });
  world.live.pages['https://example.com/'] = '1'.repeat(64);
  await world.run(second);
  assert.equal(world.posts.length, 0);
  assert.equal(world.state().deployId, first.id);
});

test('requires the exact ownership key and fails closed if publication changes after claiming a batch', async () => {
  const world = harness();
  world.keyType = 'text/html';
  await world.run(first);
  assert.equal(world.state(), undefined);
  world.keyType = 'text/plain';
  world.key = KEY + '\n';
  await world.run(first);
  assert.equal(world.state(), undefined);
  world.key = KEY;
  await world.run(first);
  world.change();
  world.afterKey = () => world.change(third);
  await world.run(second);
  assert.equal(world.posts.length, 0);
  assert.equal(world.state().deployId, first.id);
  assert.equal(world.logs.at(-1).outcome, 'publication_changed');
});

test('permanent validation errors are recorded once and a later published deploy can recover', async () => {
  for (const [status, outcome] of [[400, 'invalid_request'], [403, 'ownership_validation_failed'], [422, 'host_or_protocol_mismatch']]) {
    const world = harness();
    await world.run(first);
    world.change();
    world.response = () => new Response(null, { status });
    await world.run(second);
    world.advance(60 * 60_000);
    await world.run(second);
    assert.equal(world.posts.length, 1);
    assert.equal(world.state().lastResult.outcome, outcome);
    assert.equal(world.state().blocked, true);
    world.change(third);
    world.response = () => new Response(null, { status: 200 });
    await world.run(third);
    assert.equal(world.posts.length, 2);
    assert.equal(world.state().blocked, false);
  }
});

test('rate limits apply across deployments and honor Retry-After in seconds and HTTP dates', async () => {
  for (const header of ['1200', 'Sun, 29 Nov 2026 00:20:00 GMT', null]) {
    const world = harness();
    await world.run(first);
    world.change();
    world.response = () => new Response(null, { status: 429, headers: header ? { 'retry-after': header } : {} });
    await world.run(second);
    world.change(third);
    const delay = (header ? 20 : 15) * 60_000;
    world.advance(delay - 1);
    await world.run(third);
    assert.equal(world.posts.length, 1);
    world.advance(1);
    world.response = () => new Response(null, { status: 200 });
    await world.run(third);
    assert.equal(world.posts.length, 2);
  }
});

test('temporary server and network errors retry on later invocations with a hard limit', async () => {
  const world = harness();
  await world.run(first);
  world.change();
  world.response = () => new Response(null, { status: 503 });
  await world.run(second);
  world.advance(59_999);
  await world.run(second);
  assert.equal(world.posts.length, 1);
  world.advance(1);
  world.response = () => { throw new DOMException('Request exceeded time limit', 'TimeoutError'); };
  await world.run(second);
  world.advance(60_000);
  await world.run(second);
  world.advance(60_000);
  await world.run(second);
  assert.equal(world.posts.length, 3);
  assert.equal(world.state().lastResult.outcome, 'network_or_timeout');
  assert.equal(world.state().blocked, true);
});

test('submission sets an abort deadline, rejects invalid input and removes duplicates', async () => {
  let calls = 0;
  const mockFetch = async (url, options) => {
    calls++;
    assert.equal(url, ENDPOINT);
    assert.equal(options.signal instanceof AbortSignal, true);
    assert.deepEqual(JSON.parse(options.body).urlList, [home]);
    return new Response(null, { status: 200 });
  };
  await assert.rejects(submitBatch([home, 'https://other.example/'], mockFetch, Date.now), /Invalid/);
  await submitBatch([home, home], mockFetch, Date.now);
  assert.equal(calls, 1);
});

test('the request deadline aborts an unresponsive mocked endpoint', async () => {
  const started = Date.now();
  const result = await submitBatch([home], (_url, { signal }) => new Promise((resolve, reject) => {
    const watchdog = setTimeout(() => resolve(new Response(null, { status: 502 })), 6_000);
    signal.addEventListener('abort', () => {
      clearTimeout(watchdog);
      reject(signal.reason);
    }, { once: true });
  }), Date.now);
  assert.equal(result.outcome, 'network_or_timeout');
  assert.equal(result.retry, true);
  assert.ok(Date.now() - started < 6_000);
});

test('only one concurrent invocation claims a deployment batch and a newer deploy waits for the lease', async () => {
  const world = harness();
  await Promise.all([world.run(first), world.run(first)]);
  world.change();
  let release;
  let started;
  const active = new Promise(resolve => { started = resolve; });
  world.response = () => new Promise(resolve => { release = resolve; started(); });
  const pending = Promise.all([world.run(second), world.run(second)]);
  await active;
  world.live = manifest(third, { ...world.live.pages, [service]: 'f'.repeat(64) });
  await world.run(third);
  assert.equal(world.posts.length, 1);
  release(new Response(null, { status: 200 }));
  await pending;
  world.response = () => new Response(null, { status: 200 });
  await world.run(third);
  assert.deepEqual(world.posts[1].urlList, [service]);
  assert.equal(world.posts.length, 2);
});

test('checkpointed batches are never replayed after a later batch fails', async () => {
  const world = harness();
  await world.run(first);
  world.live = manifest(second, { ...world.live.pages });
  for (let i = 0; i < 103; i++) world.live.pages[`${home}page-${i}/`] = '1'.repeat(64);
  await world.run(second);
  world.response = () => new Response(null, { status: 500 });
  await world.run(second);
  world.advance(60_000);
  world.response = () => new Response(null, { status: 200 });
  await world.run(second);
  await world.run(second);
  assert.deepEqual(world.posts.map(post => post.urlList.length), [100, 3, 3]);
  assert.deepEqual(world.posts[1], world.posts[2]);
  assert.equal(new Set([...world.posts[0].urlList, ...world.posts[2].urlList]).size, 103);
});

test('an accepted response with a lost checkpoint does not cause the same deploy to replay', async () => {
  const world = harness();
  await world.run(first);
  world.change();
  world.beforeWrite = value => {
    if (value.lastResult?.status === 200) throw new Error('Simulated checkpoint outage');
  };
  await world.run(second);
  assert.equal(world.logs.at(-1).stage, 'record_response');
  world.beforeWrite = undefined;
  await world.run(second);
  world.advance(90_001);
  await world.run(second);
  await world.run(second);
  assert.equal(world.posts.length, 1);
  assert.equal(world.state().blocked, true);
  assert.equal(world.logs.at(-1).outcome, 'previous_request_outcome_unknown');
});
