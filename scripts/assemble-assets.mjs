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

  parts.forEach((part, index) => {
    if (part.partNumber !== index + 1) {
      throw new Error(`Missing or out-of-order base64 part for ${assetName}`);
    }
  });

  const encoded = parts.map((part) => readFileSync(part.path, 'utf8').trim()).join('');
  const buffer = Buffer.from(encoded, 'base64');

  if (
    buffer.length < 12 ||
    buffer.toString('ascii', 0, 4) !== 'RIFF' ||
    buffer.toString('ascii', 8, 12) !== 'WEBP'
  ) {
    throw new Error(`Invalid WebP image data: ${assetName}`);
  }

  const declaredLength = buffer.readUInt32LE(4) + 8;
  if (declaredLength !== buffer.length) {
    throw new Error(
      `Invalid WebP size for ${assetName}: expected ${declaredLength}, received ${buffer.length}`,
    );
  }

  writeFileSync(join(outputDir, assetName), buffer);
  console.log(`Assembled and verified ${assetName} (${buffer.length} bytes)`);
}
