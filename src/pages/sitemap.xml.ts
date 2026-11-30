import type { APIRoute } from 'astro';
import { projects } from '../data/projects';
import { articles } from '../data/journal';
import { pathFor } from '../lib/paths';
export const GET: APIRoute = ({ site }) => {
  const routes = ['', 'du-an/', 'studio/', 'goc-nhin/', 'lien-he/', 'credits/', ...projects.map(p => `du-an/${p.slug}/`), ...articles.map(a => `goc-nhin/${a.slug}/`)];
  const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map(route => `<url><loc>${escape(new URL(pathFor(route), site).href)}</loc></url>`).join('')}</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
