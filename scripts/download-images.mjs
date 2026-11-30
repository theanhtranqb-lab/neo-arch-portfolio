import { mkdir, writeFile } from 'node:fs/promises';
import { Buffer } from 'node:buffer';
import { imageSources } from '../src/data/images.ts';

// Optional asset refresh. The normal build uses the checked-in WebP files offline.
await mkdir(new URL('../public/images/', import.meta.url), { recursive: true });
for (const photo of imageSources) {
  for (const width of [800, 1800]) {
    const url = `https://images.unsplash.com/${photo.id}?auto=format&fit=crop&w=${width}&h=${Math.round(width * 2 / 3)}&q=82&fm=webp`;
    const response = await fetch(url, { signal: AbortSignal.timeout(30000) });
    if (!response.ok || !response.headers.get('content-type')?.includes('image/')) throw new Error(`Image download failed: ${photo.name} (${response.status})`);
    const buffer = Buffer.from(await response.arrayBuffer());
    if (buffer.toString('ascii', 0, 4) !== 'RIFF' || buffer.toString('ascii', 8, 12) !== 'WEBP') throw new Error(`Expected WebP: ${photo.name}`);
    const filename = `${photo.name}${width === 800 ? '-800' : ''}.webp`;
    await writeFile(new URL(`../public/images/${filename}`, import.meta.url), buffer);
    console.log(`${filename}: ${Math.round(buffer.length / 1024)} KB`);
  }
}
