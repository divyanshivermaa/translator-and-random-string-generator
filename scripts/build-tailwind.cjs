const fs = require('fs');
const path = require('path');
const postcss = require('postcss');
const tailwind = require('@tailwindcss/postcss');
const autoprefixer = require('autoprefixer');

const inputPath = path.resolve('./styles/input.css');
const outputPath = path.resolve('./styles/output.css');

async function build() {
  try {
    const input = fs.readFileSync(inputPath, 'utf8');
    const result = await postcss([tailwind, autoprefixer]).process(input, {
      from: inputPath,
      to: outputPath,
      map: false,
    });

    fs.writeFileSync(outputPath, result.css, 'utf8');
    console.log(new Date().toLocaleTimeString(), 'Built', outputPath);
  } catch (err) {
    console.error('Build error:', err && err.stack ? err.stack : err);
  }
}

const isWatch = process.argv.includes('--watch');

build();

if (isWatch) {
  console.log('Watching', inputPath);
  let timeout = null;

  const watcher = fs.watch(path.dirname(inputPath), (eventType, filename) => {
    if (!filename) return;
    const full = path.join(path.dirname(inputPath), filename);
    if (full === inputPath || filename === path.basename(inputPath) || filename === 'tailwind.config.js') {
      if (timeout) clearTimeout(timeout);
      timeout = setTimeout(() => {
        console.log('Change detected, rebuilding...');
        build();
      }, 100);
    }
  });

  process.on('SIGINT', () => {
    watcher.close();
    process.exit(0);
  });
}
