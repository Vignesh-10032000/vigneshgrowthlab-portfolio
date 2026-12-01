export const HOST = 'vigneshgrowthlab.dev';
export const ORIGIN = `https://${HOST}`;
export const SITE_ID = '252822fe-8702-4569-8d63-ceb8d24858ec';
export const BRANCH = 'main';
export const KEY = 'ed5effda76ca485ab85981d88920e13d';
export const KEY_LOCATION = `${ORIGIN}/${KEY}.txt`;
export const MANIFEST_FILE = 'indexnow-manifest.json';
export const VERSION = 1;

const deployIdPattern = /^[\da-f]{24}$/;
const commitPattern = /^[\da-f]{40}$/;
const fingerprintPattern = /^[\da-f]{64}$/;
const canonicalPath = /^\/(?:[a-z0-9]+(?:-[a-z0-9]+)*\/)*$/;
const excludedPath = /^\/(?:assets|brand|documents|fonts|images|restaurant|videos)\//;

export function isCanonicalUrl(value) {
  if (typeof value !== 'string' || value.length > 2048 || !value.startsWith(ORIGIN + '/')) return false;
  const path = value.slice(ORIGIN.length);
  return canonicalPath.test(path) && !excludedPath.test(path);
}

export function isPageMap(pages) {
  return pages !== null && typeof pages === 'object' && !Array.isArray(pages)
    && Object.entries(pages).every(([url, hash]) => isCanonicalUrl(url)
      && typeof hash === 'string' && fingerprintPattern.test(hash));
}

export function isDeployId(id) {
  return typeof id === 'string' && deployIdPattern.test(id);
}

export function productionBuild(env) {
  if (env.NETLIFY !== 'true' || env.CONTEXT !== 'production' || env.BRANCH !== BRANCH
    || env.SITE_ID !== SITE_ID || !isDeployId(env.DEPLOY_ID) || !commitPattern.test(env.COMMIT_REF ?? '')) return null;
  return { version: VERSION, deployId: env.DEPLOY_ID, commit: env.COMMIT_REF };
}

export function isPublishedManifest(manifest, { id, commit }) {
  return manifest?.version === VERSION && isDeployId(id) && manifest.deployId === id
    && typeof manifest.commit === 'string' && commitPattern.test(manifest.commit)
    && (commit === undefined || manifest.commit === commit)
    && isPageMap(manifest.pages) && Object.hasOwn(manifest.pages, ORIGIN + '/');
}

export function changedPages(previous, current) {
  const urls = [...new Set([...Object.keys(previous), ...Object.keys(current)])].sort();
  return urls.filter(url => previous[url] !== current[url]).map(url => ({
    url,
    type: current[url] === undefined ? 'deleted' : previous[url] === undefined ? 'added' : 'updated',
  }));
}

export function successfulDeploy({ deploy } = {}) {
  if (deploy?.siteId !== SITE_ID || deploy.context !== 'production' || deploy.branch !== BRANCH
    || deploy.state !== 'ready' || deploy.manual !== false || !deploy.publishedAt
    || !isDeployId(deploy.id) || !commitPattern.test(deploy.commitRef ?? '')) return null;
  return { id: deploy.id, commit: deploy.commitRef };
}

export function scheduledDeploy({ deploy, site } = {}) {
  if (site?.id !== SITE_ID || deploy?.context !== 'production' || deploy.published !== true
    || !isDeployId(deploy.id)) return null;
  return { id: deploy.id };
}
