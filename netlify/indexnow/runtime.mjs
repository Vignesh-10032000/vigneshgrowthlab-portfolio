import { getStore } from '@netlify/blobs';
import { env } from 'node:process';
import { reconcile, STORE_NAME } from './reconcile.mjs';

export function runIndexNow(candidate) {
  return reconcile(candidate, {
    mode: env.INDEXNOW_MODE ?? 'observe',
    fetch: globalThis.fetch,
    log: entry => globalThis.console.log(JSON.stringify(entry)),
    openStore: () => getStore({
      name: STORE_NAME,
      consistency: 'strong',
      fetch: (url, options) => {
        const timeout = globalThis.AbortSignal.timeout(4_000);
        const signal = options?.signal ? globalThis.AbortSignal.any([options.signal, timeout]) : timeout;
        return globalThis.fetch(url, { ...options, signal });
      },
    }),
  });
}
