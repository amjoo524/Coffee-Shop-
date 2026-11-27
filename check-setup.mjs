import { readFileSync, readdirSync, existsSync } from 'fs';
import { join } from 'path';

const root = new URL('.', import.meta.url).pathname.replace(/^\//, '');

console.log('\n=== TAILWIND SETUP CHECK ===\n');

// Check globals.css first line
const css = readFileSync('src/app/globals.css', 'utf8');
const firstLine = css.split('\n')[0];
console.log('globals.css first line:', firstLine);
console.log('Has @import tailwindcss:', firstLine.includes('@import') && firstLine.includes('tailwindcss'));

// Check public/images
console.log('\nPublic images:');
const imagesDir = 'public/images';
if (existsSync(imagesDir)) {
  readdirSync(imagesDir).forEach(f => console.log(' -', f));
} else {
  console.log(' public/images directory does NOT exist');
  if (existsSync('public')) {
    console.log(' public/ exists, contents:', readdirSync('public').join(', '));
  }
}

// Check postcss config
['postcss.config.mjs', 'postcss.config.js', '.postcssrc'].forEach(f => {
  console.log(`\n${f}:`, existsSync(f) ? readFileSync(f, 'utf8').slice(0, 200) : 'MISSING');
});

// Check tailwind config
['tailwind.config.ts', 'tailwind.config.js'].forEach(f => {
  console.log(`\n${f}:`, existsSync(f) ? readFileSync(f, 'utf8').slice(0, 200) : 'MISSING');
});
