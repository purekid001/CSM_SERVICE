import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, extname, resolve } from 'node:path';

const root = process.cwd();
const builtPage = resolve(root, 'dist/christmas-2028-preview.html');
const destination = resolve(root, 'output/CSM-Christmas-2028-Dark-Preview.html');
const mimeTypes = { '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg' };
let html = await readFile(builtPage, 'utf8');

for (const match of [...html.matchAll(/(?:src|href)="(\.\/assets\/[^"?#]+)"/g)]) {
  const relativePath = match[1];
  const mimeType = mimeTypes[extname(relativePath).toLowerCase()];
  if (!mimeType) continue;
  const bytes = await readFile(resolve(root, 'dist', relativePath));
  html = html.replaceAll(relativePath, `data:${mimeType};base64,${bytes.toString('base64')}`);
}

await mkdir(dirname(destination), { recursive: true });
await writeFile(destination, html, 'utf8');
console.log(`Standalone preview: ${destination}`);
