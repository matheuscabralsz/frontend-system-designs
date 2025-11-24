#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const CONTENT_DIR = path.join(__dirname, '../content');
const PUBLIC_DIR = path.join(__dirname, '../public');

// Simple template function
function renderTemplate(template, data) {
  return template.replace(/\{\{(\w+)\}\}/g, (match, key) => {
    return data[key] || '';
  });
}

// HTML template for pages
const pageTemplate = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{{title}}</title>
  <style>
    body {
      font-family: system-ui, -apple-system, sans-serif;
      max-width: 800px;
      margin: 0 auto;
      padding: 2rem;
      line-height: 1.6;
    }
    header { border-bottom: 2px solid #333; margin-bottom: 2rem; }
    h1 { margin: 0; }
    .meta { color: #666; font-size: 0.9rem; }
    nav { margin: 1rem 0; }
    nav a { margin-right: 1rem; }
    footer { margin-top: 3rem; padding-top: 1rem; border-top: 1px solid #ddd; color: #666; }
  </style>
</head>
<body>
  <header>
    <nav>
      <a href="/">Home</a>
      <a href="/about.html">About</a>
    </nav>
  </header>
  <main>
    {{content}}
  </main>
  <footer>
    <p>Generated with Static Site Generation • Build time: {{buildTime}}</p>
  </footer>
</body>
</html>`;

// Clear and create public directory
if (fs.existsSync(PUBLIC_DIR)) {
  fs.rmSync(PUBLIC_DIR, { recursive: true });
}
fs.mkdirSync(PUBLIC_DIR, { recursive: true });

console.log('🏗️  Building static site...\n');

// Read all content files
const contentFiles = fs.readdirSync(CONTENT_DIR)
  .filter(file => file.endsWith('.json'));

const buildTime = new Date().toISOString();
let pagesBuilt = 0;

contentFiles.forEach(file => {
  const filePath = path.join(CONTENT_DIR, file);
  const content = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

  // Generate HTML content
  let htmlContent = `<h1>${content.title}</h1>`;

  if (content.date) {
    htmlContent += `<p class="meta">Published: ${content.date}</p>`;
  }

  if (content.body) {
    htmlContent += `<div>${content.body}</div>`;
  }

  if (content.items) {
    htmlContent += '<ul>';
    content.items.forEach(item => {
      htmlContent += `<li>${item}</li>`;
    });
    htmlContent += '</ul>';
  }

  // Render final page
  const html = renderTemplate(pageTemplate, {
    title: content.title,
    content: htmlContent,
    buildTime: buildTime
  });

  // Write to public directory
  const outputFile = file.replace('.json', '.html');
  const outputPath = path.join(PUBLIC_DIR, outputFile);
  fs.writeFileSync(outputPath, html);

  console.log(`✅ Generated: ${outputFile}`);
  pagesBuilt++;
});

console.log(`\n🎉 Successfully built ${pagesBuilt} pages!`);
console.log(`📁 Output directory: ${PUBLIC_DIR}`);
console.log(`⏰ Build time: ${buildTime}\n`);
