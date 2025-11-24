const fs = require('fs');
const path = require('path');

const CONTENT_DIR = path.join(__dirname, '../content');
const PUBLIC_DIR = path.join(__dirname, '../public');
const CACHE_DIR = path.join(__dirname, '../.cache');

// Simple template function
function renderTemplate(template, data) {
  return template.replace(/\{\{(\w+)\}\}/g, (match, key) => {
    return data[key] || '';
  });
}

// HTML template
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
    .highlight { background: #fff3cd; padding: 0.5rem; border-left: 3px solid #ffc107; }
    nav { margin: 1rem 0; }
    nav a { margin-right: 1rem; }
    footer { margin-top: 3rem; padding-top: 1rem; border-top: 1px solid #ddd; color: #666; font-size: 0.9rem; }
  </style>
</head>
<body>
  <header>
    <nav>
      <a href="/">Home</a>
      <a href="/products.html">Products</a>
    </nav>
  </header>
  <main>
    {{content}}
  </main>
  <footer>
    <p><strong>ISR Mode:</strong> This page was generated at <strong>{{generatedAt}}</strong></p>
    <p class="highlight">🔄 With ISR, this page can be regenerated without rebuilding the entire site!</p>
  </footer>
</body>
</html>`;

// Generate a single page
function generatePage(slug) {
  const contentPath = path.join(CONTENT_DIR, `${slug}.json`);

  if (!fs.existsSync(contentPath)) {
    return null;
  }

  const content = JSON.parse(fs.readFileSync(contentPath, 'utf-8'));
  const generatedAt = new Date().toLocaleString();

  // Build HTML content
  let htmlContent = `<h1>${content.title}</h1>`;

  if (content.description) {
    htmlContent += `<p class="meta">${content.description}</p>`;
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

  if (content.price) {
    htmlContent += `<p><strong>Price:</strong> $${content.price}</p>`;
  }

  // Render final page
  const html = renderTemplate(pageTemplate, {
    title: content.title,
    content: htmlContent,
    generatedAt: generatedAt
  });

  return html;
}

// Save page to public directory and update cache metadata
function savePage(slug, html) {
  const outputPath = path.join(PUBLIC_DIR, `${slug}.html`);
  const cachePath = path.join(CACHE_DIR, `${slug}.json`);

  fs.writeFileSync(outputPath, html);

  // Store metadata about when page was generated
  fs.writeFileSync(cachePath, JSON.stringify({
    slug: slug,
    generatedAt: Date.now()
  }));

  return outputPath;
}

// Get cache metadata for a page
function getCacheMetadata(slug) {
  const cachePath = path.join(CACHE_DIR, `${slug}.json`);

  if (!fs.existsSync(cachePath)) {
    return null;
  }

  return JSON.parse(fs.readFileSync(cachePath, 'utf-8'));
}

module.exports = {
  generatePage,
  savePage,
  getCacheMetadata,
  CONTENT_DIR,
  PUBLIC_DIR,
  CACHE_DIR
};
