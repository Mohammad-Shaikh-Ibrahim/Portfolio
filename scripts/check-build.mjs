import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';

const output = new URL('../dist/', import.meta.url);
const home = await readFile(new URL('index.html', output), 'utf8');

for (const route of ['about/', 'projects/', 'contact/', '']) {
  const page = await readFile(new URL(`${route}index.html`, output), 'utf8');
  assert.equal(page, home, `/${route} must serve the compiled app entry`);
}
assert.equal(await readFile(new URL('404.html', output), 'utf8'), home);

const assets = Array.from(home.matchAll(/\b(?:src|href)="\/Portfolio\/([^"]+)"/g), ([, asset]) => asset);
assert(assets.some((asset) => /^assets\/.*\.js$/.test(asset)), 'HTML must link the built JavaScript beneath /Portfolio/.');
for (const asset of assets) {
  assert((await stat(new URL(asset, output))).isFile(), `Missing built asset: ${asset}`);
}
console.log('Verified static Pages entries and production asset paths.');
