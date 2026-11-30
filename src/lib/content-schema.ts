import { z } from 'zod';

const text = z.string().trim().min(1).max(10000);
export const slugSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Dùng chữ thường không dấu, số và dấu gạch ngang.');
export const mediaSchema = z.string().regex(/^\/(?:images|uploads|brand)\/[a-zA-Z0-9_/-]+\.(?:webp|png|jpe?g|avif)$/i, 'Chọn ảnh trong thư viện website.').refine(path => !path.includes('..'));
const blurb = z.object({ title: text, text });
export const siteSchema = z.object({ name: text, title: text, description: text, email: z.email(), location: text, availability: text, demo: z.boolean(), logo: mediaSchema });
export const homeSchema = z.object({
  kicker: text, heading: text, description: text, heroImage: mediaSchema, heroAlt: text,
  heroButton: text, heroCaption: text, heroProject: slugSchema, scrollText: text,
  introLabel: text, introText: text, projectsLabel: text, projectsHeading: text,
  studioLabel: text, studioHeading: text, studioText: text, studioImage: mediaSchema, studioAlt: text,
  servicesLabel: text, servicesHeading: text, journalLabel: text, journalHeading: text,
});
export const sharedSchema = z.object({ services: z.array(blurb.extend({ detail: text })).min(1).max(9), footerThought: text, ctaLabel: text, ctaHeading: text, ctaButton: text });
export const studioSchema = z.object({ eyebrow: text, heading: text, intro: text, image: mediaSchema, alt: text, valuesHeading: text, valuesIntro: text, values: z.array(blurb).min(1).max(9), processHeading: text, steps: z.array(blurb).min(1).max(9) });
const pageIntro = z.object({ eyebrow: text, heading: text, intro: text });
export const pagesSchema = z.object({ projects: pageIntro, journal: pageIntro });
export const contactSchema = pageIntro.extend({ asideText: text, faqHeading: text, faq: z.array(z.object({ question: text, answer: text })).min(1).max(20) });
export const projectSchema = z.object({
  slug: slugSchema, title: text, subtitle: text, category: z.enum(['residential', 'interior', 'hospitality']), location: text,
  year: z.number().int().min(1900).max(2200), area: text, image: mediaSchema, alt: text,
  featured: z.boolean(), order: z.number().int().min(0).default(100), materials: z.array(text).min(1).max(20),
  summary: text, concept: text, approach: text, gallery: z.array(z.object({ image: mediaSchema, alt: text, caption: text })).min(1).max(40),
});
export const articleSchema = z.object({ slug: slugSchema, title: text, excerpt: text, date: z.iso.date(), category: text, image: mediaSchema, alt: text, readTime: text, order: z.number().int().min(0).default(100), sections: z.array(z.object({ heading: text, paragraphs: z.array(text).min(1) })).min(1) });
export type Project = z.infer<typeof projectSchema>;
export type Article = z.infer<typeof articleSchema>;
export function uniqueSlugs<T extends { slug: string }>(entries: T[], label: string): T[] {
  const seen = new Set<string>();
  for (const entry of entries) { if (seen.has(entry.slug)) throw new Error(`${label}: đường dẫn bị trùng: ${entry.slug}`); seen.add(entry.slug); }
  return entries;
}
