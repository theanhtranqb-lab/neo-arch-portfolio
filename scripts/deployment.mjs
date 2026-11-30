/** Resolve user-site, repository-site and custom-domain GitHub Pages builds. */
export function resolveDeployment(env = {}) {
  const [owner, repository] = (env.GITHUB_REPOSITORY || '').split('/');
  const userSite = repository?.toLowerCase() === `${owner?.toLowerCase()}.github.io`;
  const requestedBase = env.BASE_PATH || (repository && !userSite ? `/${repository}/` : '/');
  const trimmedBase = requestedBase.replace(/^\/+|\/+$/g, '');
  const base = trimmedBase ? `/${trimmedBase}/` : '/';
  if (base.includes('..') || /[?#\\\s]/.test(base)) throw new Error('BASE_PATH must be a URL path, for example /portfolio/.');
  const site = env.SITE_URL || (owner ? `https://${owner}.github.io` : 'https://neo-arch.example');
  const url = new URL(site);
  if (!['http:', 'https:'].includes(url.protocol) || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('SITE_URL must be an http(s) origin without a subpath. Use BASE_PATH for the subpath.');
  }
  return { site: url.origin, base };
}
