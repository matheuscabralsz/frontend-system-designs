#!/usr/bin/env node

const http = require('http');
const fs = require('fs');
const path = require('path');
const { generatePage, savePage, getCacheMetadata, PUBLIC_DIR } = require('./generator');

const PORT = process.env.PORT || 3000;
const REVALIDATE_SECONDS = 10; // Revalidate pages every 10 seconds

// Track pages currently being regenerated to avoid duplicate work
const regenerating = new Set();

// Check if a page needs revalidation
function needsRevalidation(slug) {
  const metadata = getCacheMetadata(slug);

  if (!metadata) {
    return true; // No cache metadata means page doesn't exist
  }

  const ageInSeconds = (Date.now() - metadata.generatedAt) / 1000;
  return ageInSeconds > REVALIDATE_SECONDS;
}

// Regenerate a page in the background
async function revalidatePage(slug) {
  if (regenerating.has(slug)) {
    console.log(`⏳ Already regenerating: ${slug}`);
    return;
  }

  regenerating.add(slug);
  console.log(`🔄 Background revalidation started: ${slug}`);

  try {
    // Simulate async operation (could be API call, database query, etc.)
    await new Promise(resolve => setTimeout(resolve, 100));

    const html = generatePage(slug);

    if (html) {
      savePage(slug, html);
      console.log(`✅ Regenerated: ${slug}.html`);
    }
  } catch (error) {
    console.error(`❌ Error regenerating ${slug}:`, error.message);
  } finally {
    regenerating.delete(slug);
  }
}

// Create HTTP server
const server = http.createServer((req, res) => {
  let filePath = req.url === '/' ? '/index.html' : req.url;

  // Remove query params
  filePath = filePath.split('?')[0];

  const fullPath = path.join(PUBLIC_DIR, filePath);
  const slug = path.basename(filePath, '.html');

  console.log(`📥 Request: ${req.url}`);

  // Check if file exists
  if (!fs.existsSync(fullPath)) {
    res.writeHead(404, { 'Content-Type': 'text/html' });
    res.end('<h1>404 - Page Not Found</h1><p>Try visiting <a href="/">Home</a> or <a href="/products.html">Products</a></p>');
    return;
  }

  // Check if page needs revalidation
  if (needsRevalidation(slug)) {
    console.log(`⚠️  Page is stale: ${slug} (older than ${REVALIDATE_SECONDS}s)`);

    // Trigger background regeneration (don't wait for it)
    revalidatePage(slug).catch(err => {
      console.error('Revalidation error:', err);
    });

    console.log(`📤 Serving stale version while regenerating...`);
  } else {
    const metadata = getCacheMetadata(slug);
    const ageInSeconds = Math.floor((Date.now() - metadata.generatedAt) / 1000);
    console.log(`✨ Page is fresh: ${slug} (${ageInSeconds}s old)`);
  }

  // Serve the page (stale or fresh)
  const content = fs.readFileSync(fullPath, 'utf-8');

  res.writeHead(200, {
    'Content-Type': 'text/html',
    'Cache-Control': `public, s-maxage=${REVALIDATE_SECONDS}, stale-while-revalidate`
  });
  res.end(content);
});

server.listen(PORT, () => {
  console.log(`\n🚀 ISR Server running at http://localhost:${PORT}`);
  console.log(`⏱️  Revalidation interval: ${REVALIDATE_SECONDS} seconds\n`);
  console.log(`Try this:`);
  console.log(`1. Visit http://localhost:${PORT}`);
  console.log(`2. Wait ${REVALIDATE_SECONDS} seconds`);
  console.log(`3. Refresh - you'll see the page regenerate in the background!\n`);
});
