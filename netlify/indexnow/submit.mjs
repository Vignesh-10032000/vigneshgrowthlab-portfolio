import { HOST, isCanonicalUrl, KEY, KEY_LOCATION } from './manifest.mjs';

export const ENDPOINT = 'https://api.indexnow.org/indexnow';
export const BATCH_SIZE = 100;
export const MAX_ATTEMPTS = 3;
const REQUEST_TIMEOUT_MS = 4_000;
const DEFAULT_RATE_LIMIT_MS = 15 * 60_000;

const statusMessages = {
  200: 'accepted',
  202: 'key_validation_pending',
  400: 'invalid_request',
  403: 'ownership_validation_failed',
  422: 'host_or_protocol_mismatch',
  429: 'rate_limited',
};

export function fetchWithoutRedirect(fetch, url, options) {
  return fetch(url, {
    ...options,
    redirect: 'error',
    signal: globalThis.AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
}

function retryAt(header, now) {
  if (/^\d+$/.test(header ?? '')) return Math.min(now + Number(header) * 1_000, Number.MAX_SAFE_INTEGER);
  const date = Date.parse(header);
  return Number.isFinite(date) ? Math.max(now, date) : now + DEFAULT_RATE_LIMIT_MS;
}

export async function submitBatch(urls, fetch, now) {
  const urlList = [...new Set(urls)];
  if (!urlList.length || urlList.length > BATCH_SIZE || !urlList.every(isCanonicalUrl)) {
    throw new Error('Invalid IndexNow batch');
  }

  let response;
  try {
    response = await fetchWithoutRedirect(fetch, ENDPOINT, {
      method: 'POST',
      headers: { 'content-type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }),
    });
  } catch {
    return { outcome: 'network_or_timeout', status: null, retry: true };
  }

  const { status } = response;
  const temporary = status >= 500 && status < 600;
  const result = {
    status,
    outcome: statusMessages[status] ?? (temporary ? 'server_error' : 'unexpected_status'),
    retry: status === 429 || temporary,
  };
  if (status === 429 || (temporary && response.headers.has('retry-after'))) {
    result.retryAt = retryAt(response.headers.get('retry-after'), now());
  }
  // The body is unnecessary and might contain untrusted text.
  await response.body?.cancel().catch(() => {});
  return result;
}
