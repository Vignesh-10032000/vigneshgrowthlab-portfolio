import {
  changedPages, isDeployId, isPageMap, isPublishedManifest, KEY, KEY_LOCATION, MANIFEST_FILE, ORIGIN, VERSION,
} from './manifest.mjs';
import { BATCH_SIZE, fetchWithoutRedirect, MAX_ATTEMPTS, submitBatch } from './submit.mjs';

export const STORE_NAME = 'indexnow-production';
export const STATE_KEY = 'state-v1';
// Longer than the function's execution limit. An expired claim has an unknown API outcome.
const LEASE_MS = 90_000;

async function readPublishedManifest(fetch, candidate) {
  const response = await fetchWithoutRedirect(fetch, `${ORIGIN}/${MANIFEST_FILE}`, { cache: 'no-store' });
  if (response.status !== 200 || !/^application\/json(?:\s*;|$)/i.test(response.headers.get('content-type') ?? '')) {
    await response.body?.cancel();
    return null;
  }
  const manifest = await response.json();
  return isPublishedManifest(manifest, candidate) ? manifest : null;
}

async function verifyKey(fetch) {
  const response = await fetchWithoutRedirect(fetch, KEY_LOCATION, { cache: 'no-store' });
  if (response.status !== 200 || !/^text\/plain(?:\s*;|$)/i.test(response.headers.get('content-type') ?? '')) {
    await response.body?.cancel();
    return false;
  }
  return (await response.text()) === KEY;
}

function isValidState(state) {
  return state?.version === VERSION && isPageMap(state.pages) && Object.hasOwn(state.pages, ORIGIN + '/')
    && isDeployId(state.deployId) && Number.isSafeInteger(state.retryAt) && state.retryAt >= 0
    && Number.isSafeInteger(state.leaseUntil) && state.leaseUntil >= 0
    && Number.isInteger(state.attempts) && state.attempts >= 0 && state.attempts <= MAX_ATTEMPTS
    && typeof state.blocked === 'boolean';
}

export async function reconcile(candidate, { mode, openStore, fetch, now = Date.now, log }) {
  if (!candidate || !['observe', 'submit'].includes(mode)) return;
  const record = (outcome, details = {}) => log({ component: 'indexnow', deployId: candidate.id, outcome, ...details });
  let stage = 'verify_publication';
  try {
    const manifest = await readPublishedManifest(fetch, candidate);
    if (!manifest) return record('publication_unverified');

    stage = 'read_state';
    const store = openStore();
    const entry = await store.getWithMetadata(STATE_KEY, { type: 'json' });
    const state = entry?.data;
    if (entry && (!isValidState(state) || !entry.etag)) return record('invalid_state');

    if (!state) {
      stage = 'initialize_baseline';
      if (!(await verifyKey(fetch))) return record('key_file_unverified');
      if (!(await readPublishedManifest(fetch, candidate))) return record('publication_changed');
      const baseline = {
        version: VERSION, deployId: candidate.id, pages: manifest.pages,
        attempts: 0, retryAt: 0, leaseUntil: 0, blocked: false,
      };
      const { modified } = await store.setJSON(STATE_KEY, baseline, { onlyIfNew: true });
      return record(modified ? 'baseline_initialized' : 'state_changed', { pages: Object.keys(manifest.pages).length });
    }

    const changes = changedPages(state.pages, manifest.pages);
    if (!changes.length) {
      if (state.deployId !== candidate.id && state.leaseUntil <= now() && state.retryAt <= now()) {
        if (state.leaseUntil) record('previous_request_outcome_unknown', { previousDeployId: state.deployId });
        stage = 'checkpoint_unchanged';
        const updated = { ...state, deployId: candidate.id, attempts: 0, retryAt: 0, leaseUntil: 0, blocked: false };
        const { modified } = await store.setJSON(STATE_KEY, updated, { onlyIfMatch: entry.etag });
        return record(modified ? 'unchanged' : 'state_changed');
      }
      return;
    }

    const sameDeploy = state.deployId === candidate.id;
    if (mode === 'submit' && (state.leaseUntil > now() || state.retryAt > now() || (sameDeploy && state.blocked))) return;

    stage = 'verify_key_file';
    if (!(await verifyKey(fetch))) return record('key_file_unverified');
    if (mode === 'observe') return record('observed_changes', { changes });
    if (state.leaseUntil) {
      record('previous_request_outcome_unknown', { previousDeployId: state.deployId });
      if (sameDeploy) {
        // A timed-out invocation might have sent a successful POST before losing the response.
        // Stop automatic sends for this deploy until an operator investigates or a new deploy is published.
        stage = 'record_uncertain_attempt';
        await store.setJSON(STATE_KEY, { ...state, leaseUntil: 0, blocked: true }, { onlyIfMatch: entry.etag });
        return;
      }
    }

    stage = 'claim_batch';
    const batch = changes.slice(0, BATCH_SIZE);
    const claim = {
      ...state, deployId: candidate.id, attempts: sameDeploy ? state.attempts + 1 : 1,
      leaseUntil: now() + LEASE_MS, blocked: false,
    };
    const { modified, etag } = await store.setJSON(STATE_KEY, claim, { onlyIfMatch: entry.etag });
    if (!modified) return record('state_changed');
    if (!etag) return record('claim_unverified');

    stage = 'reverify_publication';
    let stillPublished;
    try {
      stillPublished = await readPublishedManifest(fetch, candidate);
    } catch {
      stillPublished = null;
    }
    if (!stillPublished) {
      await store.setJSON(STATE_KEY, state, { onlyIfMatch: etag });
      return record('publication_changed');
    }

    stage = 'submit_batch';
    const result = await submitBatch(batch.map(change => change.url), fetch, now);
    const accepted = result.status === 200 || result.status === 202;
    const blocked = !accepted && (!result.retry || claim.attempts >= MAX_ATTEMPTS);
    const updated = {
      ...claim, attempts: accepted ? 0 : claim.attempts, blocked, leaseUntil: 0,
      retryAt: result.retry ? Math.max(now() + 60_000, result.retryAt ?? 0) : 0,
      lastResult: { deployId: candidate.id, at: now(), status: result.status, outcome: result.outcome, count: batch.length },
    };
    if (accepted) {
      for (const { url, type } of batch) {
        if (type === 'deleted') delete updated.pages[url];
        else updated.pages[url] = manifest.pages[url];
      }
    }
    record(result.outcome, { status: result.status, attempt: claim.attempts, blocked, retryAt: updated.retryAt, changes: batch });
    stage = 'record_response';
    const checkpoint = await store.setJSON(STATE_KEY, updated, { onlyIfMatch: etag });
    if (!checkpoint.modified) record('response_checkpoint_failed');
  } catch {
    record('operation_failed', { stage });
  }
}
