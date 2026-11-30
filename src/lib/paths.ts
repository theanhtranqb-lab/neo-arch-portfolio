/** Use for every public asset and internal link, including GitHub Pages subpaths. */
export function pathFor(path = ''): string {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\/+/, '')}`;
}
