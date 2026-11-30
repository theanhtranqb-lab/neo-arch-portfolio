import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { resolveDeployment } from './deployment.mjs';

const root = path.resolve('dist');
const { base, site } = resolveDeployment(process.env);
const failures = [];
async function walk(directory) {
  const files = await readdir(directory, { withFileTypes: true });
  return (await Promise.all(files.map(file => file.isDirectory() ? walk(path.join(directory, file.name)) : path.join(directory, file.name)))).flat();
}
const files = await walk(root);
const htmlFiles = files.filter(file => file.endsWith('.html'));
let checked = 0;
let indexablePages = 0;
for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  const relative = path.relative(root, file).replaceAll(path.sep, '/');
  if (!/<meta[^>]+name="robots"[^>]+content="noindex/.test(html)) indexablePages++;
  if (!/<html[^>]+lang="vi"/.test(html)) failures.push(`${relative}: missing language`);
  if ((html.match(/<h1\b/g) || []).length !== 1) failures.push(`${relative}: expected one h1`);
  if (!html.includes('name="description"')) failures.push(`${relative}: missing description`);
  for (const match of html.matchAll(/<(?:a|img|link|script|source)\b[^>]*>/g)) {
    const tag = match[0];
    if (tag.startsWith('<img') && !/\balt=/.test(tag)) failures.push(`${relative}: image missing alt`);
    const refs = [...tag.matchAll(/(?:href|src)="([^"]+)"/g)].map(value => value[1]);
    const srcset = tag.match(/srcset="([^"]+)"/);
    if (srcset) refs.push(...srcset[1].split(',').map(value => value.trim().split(/\s+/)[0]));
    for (const ref of refs) {
      if (/^(https?:|mailto:|tel:|data:|#)/.test(ref)) continue;
      const pathname = decodeURIComponent(ref.split(/[?#]/)[0]);
      if (!pathname) continue;
      if (pathname.startsWith('/') && !pathname.startsWith(base)) { failures.push(`${relative}: URL escapes base ${base}: ${pathname}`); continue; }
      const localPath = pathname.startsWith('/') ? pathname.slice(base.length) : path.join(path.dirname(relative), pathname);
      let target = path.resolve(root, localPath);
      if (!target.startsWith(`${root}${path.sep}`) && target !== root) { failures.push(`${relative}: path escapes dist`); continue; }
      try { if ((await stat(target)).isDirectory()) target = path.join(target, 'index.html'); await stat(target); checked++; }
      catch { failures.push(`${relative}: missing ${ref}`); }
    }
  }
  const canonical = html.match(/rel="canonical" href="([^"]+)"/);
  if (!canonical || !canonical[1].startsWith(`${site}${base}`)) failures.push(`${relative}: invalid canonical`);
}
for (const filename of ['404.html', '.nojekyll', 'robots.txt', 'sitemap.xml']) {
  if (!files.includes(path.join(root, filename))) failures.push(`Missing ${filename}`);
}
const sitemap = await readFile(path.join(root, 'sitemap.xml'), 'utf8');
if ((sitemap.match(/<loc>/g) || []).length !== indexablePages) failures.push('Sitemap does not cover every indexable public page');
if (!sitemap.includes(`${site}${base}`)) failures.push('Sitemap origin/base mismatch');
const robots = await readFile(path.join(root, 'robots.txt'), 'utf8');
if (!robots.includes(`${site}${base}sitemap.xml`)) failures.push('robots.txt sitemap mismatch');
if (failures.length) { console.error(failures.join('\n')); process.exitCode = 1; }
else console.log(`Verified ${htmlFiles.length} HTML pages, ${checked} internal references, sitemap, robots and GitHub Pages assets (base: ${base}).`);
