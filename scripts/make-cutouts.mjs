import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { removeBackground } from '@imgly/background-removal-node';
import sharp from 'sharp';

const INPUT_DIR = path.resolve('public/images');
const OUTPUT_DIR = path.resolve('public/images/cutouts');
const MAX_WIDTH = 640;
const MAX_BYTES = 120 * 1024;

const DRINK_FILES = [
  'appuccino.jpg',
  'flat-white.jpg',
  'iced-americano.jpg',
  'iced-latte.jpg',
];

async function processDrink(filename) {
  const inputPath = path.join(INPUT_DIR, filename);
  const baseName = path.parse(filename).name;
  const outputPath = path.join(OUTPUT_DIR, `${baseName}.webp`);

  const inputBuffer = await readFile(inputPath);
  const inputBlob = new Blob([inputBuffer], { type: 'image/jpeg' });

  console.log(`Removing background: ${filename}...`);
  const resultBlob = await removeBackground(inputBlob, {
    output: { format: 'image/png' },
  });
  const pngBuffer = Buffer.from(await resultBlob.arrayBuffer());

  let quality = 80;
  let webpBuffer = await sharp(pngBuffer)
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality, alphaQuality: 85 })
    .toBuffer();

  while (webpBuffer.byteLength > MAX_BYTES && quality > 45) {
    quality -= 10;
    webpBuffer = await sharp(pngBuffer)
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .webp({ quality, alphaQuality: Math.max(60, quality) })
      .toBuffer();
  }

  await writeFile(outputPath, webpBuffer);
  const info = await stat(outputPath);
  const meta = await sharp(webpBuffer).metadata();
  console.log(
    `Saved ${outputPath} (${meta.width}x${meta.height}, ${(info.size / 1024).toFixed(1)} KB, q=${quality})`
  );
}

async function main() {
  await mkdir(OUTPUT_DIR, { recursive: true });
  for (const file of DRINK_FILES) {
    try {
      await processDrink(file);
    } catch (err) {
      console.error(`Failed on ${file}:`, err);
    }
  }
}

main();
