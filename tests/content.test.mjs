import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { projectSchema, articleSchema, siteSchema, homeSchema, studioSchema, pagesSchema, sharedSchema, contactSchema, mediaSchema, uniqueSlugs } from '../src/lib/content-schema.ts';
import { createCMSConfig } from '../src/cms/config.ts';
import { validateCMSContent } from '../src/cms/validate.ts';

const json = async path => JSON.parse(await readFile(new URL(path, import.meta.url), 'utf8'));
const settings = { site: siteSchema, home: homeSchema, studio: studioSchema, pages: pagesSchema, shared: sharedSchema, contact: contactSchema };

test('every editable JSON document is valid and references existing local assets', async () => {
  const documents = [];
  for (const [name, schema] of Object.entries(settings)) documents.push(schema.parse(await json(`../src/content/settings/${name}.json`)));
  for (const [folder, schema] of [['projects', projectSchema], ['journal', articleSchema]]) {
    const entries = [];
    for (const filename of await readdir(new URL(`../src/content/${folder}/`, import.meta.url))) if (filename.endsWith('.json')) entries.push(schema.parse(await json(`../src/content/${folder}/${filename}`)));
    uniqueSlugs(entries, folder);
    documents.push(...entries);
  }
  const paths = new Set();
  function collect(value) { if (typeof value === 'string' && /^\/(images|uploads|brand)\//.test(value)) paths.add(value); else if (value && typeof value === 'object') Object.values(value).forEach(collect); }
  documents.forEach(collect);
  for (const asset of paths) assert.ok((await stat(new URL(`../public${asset}`, import.meta.url))).isFile(), `Missing image: ${asset}`);
});

test('CMS exposes every settings document and every field required by the public site', () => {
  const config = createCMSConfig('https://example.com/portfolio/', '/portfolio/brand/neo.png');
  const collection = config.collections.find(collection => collection.name === 'website');
  for (const [name, schema] of Object.entries(settings)) {
    const file = collection.files.find(file => file.name === name);
    assert.ok(file, `Missing CMS document ${name}`);
    assert.deepEqual(file.fields.map(field => field.name).sort(), Object.keys(schema.shape).sort(), name);
    assert.equal(file.file, `src/content/settings/${name}.json`);
  }
  for (const [name, schema] of [['projects', projectSchema], ['journal', articleSchema]]) {
    const collection = config.collections.find(collection => collection.name === name);
    assert.deepEqual(collection.fields.map(field => field.name).sort(), Object.keys(schema.shape).sort(), name);
    assert.equal(collection.create, true);
  }
  assert.deepEqual(config.backend.auth_methods, ['token']);
  assert.equal(config.backend.branch, 'main');
});

test('content rejects invalid dates, duplicate routes and unsafe image paths', async () => {
  for (const value of ['https://other.example/image.jpg', '/uploads/../secret.png', '/outside/logo.png', '/uploads/script.svg', '/uploads/name with spaces.jpg']) assert.equal(mediaSchema.safeParse(value).success, false, value);
  assert.equal(mediaSchema.parse('/uploads/anh-nha-moi.png'), '/uploads/anh-nha-moi.png');
  const article = await json('../src/content/journal/anh-sang-la-vat-lieu.json');
  assert.equal(articleSchema.safeParse({ ...article, date: '2026-02-30' }).success, false);
  const project = await json('../src/content/projects/the-still-house.json');
  assert.equal(projectSchema.safeParse({ ...project, slug: '../../escape' }).success, false);
  assert.equal(projectSchema.safeParse({ ...project, gallery: [] }).success, false);
  assert.throws(() => uniqueSlugs([{slug: 'same'}, {slug: 'same'}], 'Projects'), /same/);
});

test('editor blocks bad data before publish and accepts uploaded image paths', async () => {
  const project = await json('../src/content/projects/the-still-house.json');
  assert.doesNotThrow(() => validateCMSContent('projects', '', { ...project, image: '/uploads/anh-thuc-te.jpg' }));
  assert.throws(() => validateCMSContent('projects', '', { ...project, gallery: [] }), /Chưa thể lưu/);
  const site = await json('../src/content/settings/site.json');
  assert.doesNotThrow(() => validateCMSContent('website', 'src/content/settings/site.json', site));
  assert.throws(() => validateCMSContent('website', 'src/content/settings/site.json', { ...site, email: 'invalid' }), /email/);
});
