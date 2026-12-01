import { createHash } from 'node:crypto';
import { mkdir, mkdtemp, readFile, rm, unlink, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';
import { isPublishedManifest, MANIFEST_FILE, productionBuild } from '../netlify/indexnow/manifest.mjs';

const serverDir = await mkdtemp(join(process.cwd(), 'dist-ssr-'));
try {
  await build({
    build: { ssr: 'src/entry-server.jsx', outDir: serverDir, copyPublicDir: false },
  });

  const { renderPage, pages, marketingHead, sitemap } = await import(pathToFileURL(join(serverDir, 'entry-server.js')).href);
  const output = join(process.cwd(), 'dist');
  const html = await readFile(join(output, 'index.html'), 'utf8');
  const manifestPath = join(output, '.vite', 'manifest.json');
  const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
  const homeChunk = manifest['src/App.jsx'];
  if (!homeChunk?.file) throw new Error('The homepage chunk is missing from the client build.');
  const homeResources = [
    '<link rel="modulepreload" fetchpriority="low" href="/' + homeChunk.file + '">',
    ...(homeChunk.css ?? []).map(file => '<link rel="stylesheet" href="/' + file + '">'),
  ].join('\n');
  await unlink(manifestPath);
  const root = '<div id="root"></div>';
  if (!html.includes(root) || !html.includes('<!--vgl-head-->')) throw new Error('Missing marketing page template markers.');
  const deployment = productionBuild(process.env);
  const language = html.match(/<html\b[^>]*\blang="([^"]+)"/)?.[1];
  const fingerprints = {};
  for (const page of [null, ...pages]) {
    const file = join(output, page?.path ?? '/', 'index.html');
    const head = marketingHead(page);
    const content = renderPage(page);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, html.replace('<!--vgl-head-->', () => page ? head : head + '\n' + homeResources)
      .replace(root, () => '<div id="root">' + content + '</div>'));
    if (deployment) {
      const canonical = head.match(/<link rel="canonical" href="([^"]+)"\s*\/?>/)?.[1];
      // Hash crawlable content and metadata before adding Vite's client asset URLs.
      if (canonical) fingerprints[canonical] = createHash('sha256').update(JSON.stringify([language, head, content])).digest('hex');
    }
  }
  const sitemapXml = sitemap();
  await writeFile(join(output, 'sitemap.xml'), sitemapXml);
  if (['deploy-preview', 'branch-deploy'].includes(process.env.CONTEXT)) {
    const headers = join(output, '_headers');
    const rules = await readFile(headers, 'utf8');
    const globalRule = /^\/\*\r?\n/m;
    if (!globalRule.test(rules)) throw new Error('The preview requires a global noindex rule in _headers.');
    await writeFile(headers, rules.replace(globalRule, '/*\n  X-Robots-Tag: noindex\n'));
  }
  if (deployment) {
    const urls = Array.from(sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g), match => match[1]);
    const manifest = { ...deployment, pages: fingerprints };
    if (new Set(urls).size !== urls.length || urls.length !== pages.length + 1
      || urls.length !== Object.keys(fingerprints).length || !urls.every(url => Object.hasOwn(fingerprints, url))
      || !isPublishedManifest(manifest, { id: deployment.deployId })) {
      console.error('IndexNow manifest omitted because canonical pages and sitemap do not agree.');
    } else {
      try {
        await writeFile(join(output, MANIFEST_FILE), JSON.stringify(manifest), 'utf8');
      } catch {
        console.error('IndexNow manifest could not be written.');
      }
    }
  }
} finally {
  await rm(serverDir, { recursive: true, force: true });
}
