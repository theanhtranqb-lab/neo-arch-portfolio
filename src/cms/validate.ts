import { projectSchema, articleSchema, siteSchema, homeSchema, studioSchema, sharedSchema, pagesSchema, contactSchema } from '../lib/content-schema.ts';

const settings = { site: siteSchema, home: homeSchema, studio: studioSchema, shared: sharedSchema, pages: pagesSchema, contact: contactSchema };
/** Shared build and editor validation: reject invalid content before a GitHub write. */
export function validateCMSContent(collection: string, entryPath: string, data: unknown): void {
  const name = entryPath.split('/').pop()?.replace(/\.json$/, '') as keyof typeof settings;
  const schema = collection === 'projects' ? projectSchema : collection === 'journal' ? articleSchema : collection === 'website' ? settings[name] : undefined;
  if (!schema) throw new Error('Không xác định được loại nội dung. Vui lòng tải lại bảng quản trị.');
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new Error(`Chưa thể lưu. Kiểm tra các trường: ${result.error.issues.slice(0, 5).map(issue => `${issue.path.join('.')}: ${issue.message}`).join('; ')}`);
  }
}
