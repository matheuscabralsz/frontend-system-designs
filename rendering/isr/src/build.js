#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { generatePage, savePage, CONTENT_DIR, PUBLIC_DIR, CACHE_DIR } = require('./generator');

// Initialize directories
[PUBLIC_DIR, CACHE_DIR].forEach(dir => {
  if (fs.existsSync(dir)) {
    fs.rmSync(dir, { recursive: true });
  }
  fs.mkdirSync(dir, { recursive: true });
});

console.log('🏗️  Initial ISR build...\n');

// Get all content files
const contentFiles = fs.readdirSync(CONTENT_DIR)
  .filter(file => file.endsWith('.json'));

let pagesBuilt = 0;

contentFiles.forEach(file => {
  const slug = file.replace('.json', '');
  const html = generatePage(slug);

  if (html) {
    savePage(slug, html);
    console.log(`✅ Generated: ${slug}.html`);
    pagesBuilt++;
  }
});

console.log(`\n🎉 Initial build complete! Generated ${pagesBuilt} pages`);
console.log(`📁 Pages are in: ${PUBLIC_DIR}`);
console.log(`💾 Cache metadata in: ${CACHE_DIR}\n`);
