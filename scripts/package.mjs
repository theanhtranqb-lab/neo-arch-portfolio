import { mkdir, readFile, writeFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { zipSync } from 'fflate';

const projectRoot = path.resolve('.');
const releaseDirectory = path.join(projectRoot, 'releases');
await mkdir(releaseDirectory, { recursive: true });
const sourceRoots = ['src', 'public', 'scripts', 'tests', 'docs', '.github'];
const sourceFiles = ['package.json', 'package-lock.json', 'astro.config.mjs', 'tsconfig.json', '.gitignore', '.env.example', '.nvmrc', 'README.md', 'AGENTS.md', 'CODEX_HANDOFF.md', 'THIRD_PARTY_NOTICES.md', 'LICENSE'];
async function collect(directory, prefix = '') {
  const entries = {};
  for (const item of await readdir(directory, { withFileTypes: true })) {
    const diskPath = path.join(directory, item.name);
    const name = `${prefix}${item.name}`;
    if (item.isSymbolicLink()) throw new Error(`Cannot package symbolic link: ${name}`);
    if (item.isDirectory()) Object.assign(entries, await collect(diskPath, `${name}/`));
    else entries[name] = new Uint8Array(await readFile(diskPath));
  }
  return entries;
}
const source = {};
for (const filename of sourceFiles) source[`neo-arch-portfolio/${filename}`] = new Uint8Array(await readFile(path.join(projectRoot, filename)));
for (const directory of sourceRoots) Object.assign(source, await collect(path.join(projectRoot, directory), `neo-arch-portfolio/${directory}/`));
const build = await collect(path.join(projectRoot, 'dist'));
if (!build['index.html']) throw new Error('Run npm run build before packaging.');
const checksums = [];
for (const [filename, entries] of [['neo-arch-portfolio-source.zip', source], ['neo-arch-portfolio-static.zip', build]]) {
  const archive = zipSync(entries, { level: 6 });
  await writeFile(path.join(releaseDirectory, filename), archive);
  checksums.push(`${createHash('sha256').update(archive).digest('hex')}  ${filename}`);
  console.log(`${filename}: ${Object.keys(entries).length} files, ${(archive.length / 1024 / 1024).toFixed(2)} MB`);
}
await writeFile(path.join(releaseDirectory, 'SHA256SUMS.txt'), `${checksums.join('\n')}\n`);
