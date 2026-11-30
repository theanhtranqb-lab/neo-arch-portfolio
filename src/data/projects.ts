import { projectSchema, uniqueSlugs } from '../lib/content-schema';
export type { Project } from '../lib/content-schema';
export const categories = [
  { id: 'all', label: 'Tất cả' },
  { id: 'residential', label: 'Nhà ở' },
  { id: 'interior', label: 'Nội thất' },
  { id: 'hospitality', label: 'Nghỉ dưỡng' },
] as const;
export type Category = Exclude<(typeof categories)[number]['id'], 'all'>;
const entries = import.meta.glob('../content/projects/*.json', { eager: true, import: 'default' });
export const projects = uniqueSlugs(Object.values(entries).map(entry => projectSchema.parse(entry)), 'Dự án').sort((a, b) => a.order - b.order || a.title.localeCompare(b.title, 'vi'));
export const categoryLabel = (id: Category) => categories.find(category => category.id === id)?.label ?? id;
