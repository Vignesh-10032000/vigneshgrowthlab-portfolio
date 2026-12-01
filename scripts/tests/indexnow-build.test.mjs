import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { test } from 'node:test';
import { isPublishedManifest, KEY, MANIFEST_FILE, ORIGIN, productionBuild } from '../../netlify/indexnow/manifest.mjs';

test('the production artifact pairs every sitemap canonical with a fingerprint and serves the exact key bytes', async () => {
  const deployment = productionBuild(process.env);
  assert.ok(deployment, 'Run with the same simulated Netlify production metadata as the build');
  const key = 'ed5effda76ca485ab85981d88920e13d';
  assert.equal(KEY, key);
  const [keyBytes, sitemap, robots, headers, json] = await Promise.all([
    readFile(`dist/${key}.txt`),
    readFile('dist/sitemap.xml', 'utf8'),
    readFile('dist/robots.txt', 'utf8'),
    readFile('dist/_headers', 'utf8'),
    readFile(`dist/${MANIFEST_FILE}`, 'utf8'),
  ]);
  assert.deepEqual(keyBytes, Buffer.from(key, 'utf8'));
  assert.match(headers, new RegExp(`/${key}\\.txt\\r?\\n  Content-Type: text/plain; charset=utf-8`));
  assert.match(headers, /\/indexnow-manifest\.json\r?\n {2}Cache-Control: no-store\r?\n {2}Netlify-CDN-Cache-Control: no-store\r?\n {2}X-Robots-Tag: noindex/);
  assert.doesNotMatch(headers, /^\/\*\r?\n {2}X-Robots-Tag: noindex/m);
  assert.ok(robots.includes(`${ORIGIN}/sitemap.xml`));
  const urls = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), match => match[1]);
  const manifest = JSON.parse(json);
  assert.equal(isPublishedManifest(manifest, { id: deployment.deployId, commit: deployment.commit }), true);
  assert.deepEqual(Object.keys(manifest.pages).sort(), urls.sort());
  await Promise.all(urls.map(async url => {
    const html = await readFile(join('dist', new URL(url).pathname, 'index.html'), 'utf8');
    assert.ok(html.includes(`<link rel="canonical" href="${url}"`), url);
  }));
});
