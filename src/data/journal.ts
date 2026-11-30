import { articleSchema, uniqueSlugs } from '../lib/content-schema';
export type { Article } from '../lib/content-schema';
const entries = import.meta.glob('../content/journal/*.json', { eager: true, import: 'default' });
export const articles = uniqueSlugs(Object.values(entries).map(entry => articleSchema.parse(entry)), 'Bài viết').sort((a, b) => a.order - b.order || b.date.localeCompare(a.date));
export const formatDate = (date: string) => new Date(`${date}T00:00:00Z`).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' });
