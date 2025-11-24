#!/usr/bin/env node

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, '../public');

// MIME types
const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json'
};

// Mock product data
function getProducts() {
  return [
    {
      id: 1,
      name: 'Laptop Pro',
      description: 'High-performance laptop for developers',
      price: 1299.99,
      stock: Math.floor(Math.random() * 50) + 10
    },
    {
      id: 2,
      name: 'Wireless Mouse',
      description: 'Ergonomic wireless mouse',
      price: 49.99,
      stock: Math.floor(Math.random() * 100) + 20
    },
    {
      id: 3,
      name: 'Mechanical Keyboard',
      description: 'RGB mechanical gaming keyboard',
      price: 149.99,
      stock: Math.floor(Math.random() * 30) + 5
    },
    {
      id: 4,
      name: '4K Monitor',
      description: '27-inch 4K display',
      price: 599.99,
      stock: Math.floor(Math.random() * 20) + 3
    },
    {
      id: 5,
      name: 'USB-C Hub',
      description: 'Multi-port USB-C adapter',
      price: 79.99,
      stock: Math.floor(Math.random() * 60) + 15
    },
    {
      id: 6,
      name: 'Webcam HD',
      description: '1080p webcam with autofocus',
      price: 129.99,
      stock: Math.floor(Math.random() * 40) + 8
    }
  ];
}

// Create HTTP server
const server = http.createServer((req, res) => {
  const url = req.url.split('?')[0];

  console.log(`📥 ${req.method} ${url}`);

  // API endpoints
  if (url.startsWith('/api/')) {
    handleApiRequest(req, res, url);
    return;
  }

  // Serve static files
  serveStaticFile(req, res, url);
});

// Handle API requests
async function handleApiRequest(req, res, url) {
  // Simulate network latency
  await new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 200));

  if (url === '/api/products') {
    console.log('   🌐 API: Fetching products');
    const products = getProducts();

    res.writeHead(200, {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*'
    });
    res.end(JSON.stringify(products));
    console.log(`   ✅ Sent ${products.length} products`);
    return;
  }

  // 404 for unknown API endpoints
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'API endpoint not found' }));
}

// Serve static files
function serveStaticFile(req, res, url) {
  // Default to index.html
  let filePath = url === '/' ? '/index.html' : url;
  filePath = path.join(PUBLIC_DIR, filePath);

  // Check if file exists
  if (!fs.existsSync(filePath)) {
    // For CSR, always serve index.html for non-API routes (client-side routing)
    filePath = path.join(PUBLIC_DIR, 'index.html');
  }

  const ext = path.extname(filePath);
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(500);
      res.end('Server Error');
      return;
    }

    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': 'no-cache' // Don't cache in development
    });
    res.end(content);
    console.log(`   📄 Served: ${path.basename(filePath)}`);
  });
}

server.listen(PORT, () => {
  console.log(`\n🚀 CSR Server running at http://localhost:${PORT}`);
  console.log(`\n📖 Key differences from SSR:`);
  console.log(`   • Server sends minimal HTML shell`);
  console.log(`   • JavaScript builds UI in the browser`);
  console.log(`   • API endpoints provide data to client`);
  console.log(`\n💡 Open DevTools Network tab to see:`);
  console.log(`   1. HTML loads (nearly empty)`);
  console.log(`   2. JS/CSS download`);
  console.log(`   3. API calls made by browser\n`);
});
