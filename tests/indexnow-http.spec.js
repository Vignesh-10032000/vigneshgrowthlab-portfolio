import { expect, test } from '@playwright/test';

test('the IndexNow ownership file is served as exact text without a redirect', async ({ request }) => {
  const key = 'ed5effda76ca485ab85981d88920e13d';
  const response = await request.get(`/${key}.txt`, { maxRedirects: 0 });
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toMatch(/^text\/plain(?:\s*;|$)/i);
  expect(await response.body()).toEqual(Buffer.from(key, 'utf8'));
});
