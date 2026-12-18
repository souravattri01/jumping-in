import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const sourceDir = join(root, 'assets', 'base64');
const outputDir = join(root, 'public', 'images');
mkdirSync(outputDir, { recursive: true });

const files = readdirSync(sourceDir).filter((name) => name.endsWith('.b64'));
const groups = new Map();

for (const name of files) {
  const match = name.match(/^(.*)\.(\d+)\.b64$/);
  if (!match) continue;
  const [, assetName, partNumber] = match;
  const group = groups.get(assetName) ?? [];
  group.push({ partNumber: Number(partNumber), path: join(sourceDir, name) });
  groups.set(assetName, group);
}

for (const [assetName, parts] of groups) {
  parts.sort((a, b) => a.partNumber - b.partNumber);
  const encoded = parts.map((part) => readFileSync(part.path, 'utf8').trim()).join('');
  const buffer = Buffer.from(encoded, 'base64');
  if (buffer.length === 0) throw new Error(`Empty decoded asset: ${assetName}`);
  writeFileSync(join(outputDir, assetName), buffer);
  console.log(`Assembled ${assetName} (${buffer.length} bytes)`);
}
