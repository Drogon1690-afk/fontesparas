// Regenerates public/og-default.png (1200x630) from public/og-default.svg.
// Social platforms do not render SVG og:images, so the PNG is the asset
// referenced by src/lib/seo.ts. Run: node scripts/generate-og.mjs
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'public', 'og-default.svg');
const out = join(root, 'public', 'og-default.png');

const info = await sharp(src, { density: 96 })
  .resize(1200, 630, { fit: 'fill' })
  .png({ compressionLevel: 9 })
  .toFile(out);

console.log(`og-default.png: ${info.width}x${info.height}, ${info.size} bytes`);
if (info.width !== 1200 || info.height !== 630) {
  console.error('ERROR: unexpected dimensions');
  process.exit(1);
}
