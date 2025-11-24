// Client-Side Rendering (CSR) Application
// This JavaScript runs in the browser and builds the entire UI

console.log('📦 JavaScript loaded - CSR app starting...');

// Simple client-side router
class Router {
  constructor() {
    this.routes = {};
    this.currentRoute = '/';
  }

  register(path, handler) {
    this.routes[path] = handler;
  }

  navigate(path) {
    this.currentRoute = path;
    const handler = this.routes[path] || this.routes['/'];
    handler();
    this.updateActiveNav(path);
  }

  updateActiveNav(path) {
    document.querySelectorAll('nav button').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.route === path);
    });
  }
}

// Simple state management
const state = {
  products: null,
  counter: 0,
  loading: false
};

// API client
async function fetchProducts() {
  console.log('🌐 Fetching products from API...');
  const response = await fetch('/api/products');
  const data = await response.json();
  console.log('✅ Products fetched:', data);
  return data;
}

// Page components
function renderHomePage() {
  return `
    <h2>What is Client-Side Rendering?</h2>
    <p>CSR sends a minimal HTML shell to the browser. JavaScript then:</p>
    <ul>
      <li>Downloads and executes in the browser</li>
      <li>Fetches data from APIs</li>
      <li>Builds the DOM dynamically</li>
      <li>Handles routing and interactivity</li>
    </ul>

    <h2>How CSR Works</h2>
    <div class="info-box">
      <strong>Step 1:</strong> Server sends nearly empty HTML<br>
      <strong>Step 2:</strong> Browser downloads JavaScript<br>
      <strong>Step 3:</strong> JavaScript executes and builds UI<br>
      <strong>Step 4:</strong> JavaScript fetches data from APIs<br>
      <strong>Step 5:</strong> UI updates with data
    </div>

    <h2>Benefits of CSR</h2>
    <ul>
      <li><strong>Fast server response</strong> - Just sends minimal HTML</li>
      <li><strong>Rich interactivity</strong> - Full JavaScript capabilities</li>
      <li><strong>Reduced server load</strong> - No rendering on server</li>
      <li><strong>Decoupled frontend/backend</strong> - APIs only</li>
      <li><strong>Offline capabilities</strong> - With service workers</li>
    </ul>

    <h2>Trade-offs</h2>
    <ul>
      <li><strong>Poor SEO</strong> - Search engines see empty HTML</li>
      <li><strong>Slow First Contentful Paint</strong> - Must wait for JS</li>
      <li><strong>Large JavaScript bundles</strong> - More to download</li>
      <li><strong>Loading states needed</strong> - Data fetched after render</li>
    </ul>

    <div class="highlight">
      🔍 Try "View Page Source" in your browser - you'll see the HTML is nearly empty!
      All this content was built by JavaScript.
    </div>
  `;
}

function renderInteractivePage() {
  return `
    <h2>Interactive Features</h2>
    <p>CSR excels at rich client-side interactivity without server round-trips.</p>

    <h3>Counter Demo</h3>
    <p>This counter updates instantly - no server involved!</p>
    <div class="counter">
      <button onclick="decrementCounter()">-</button>
      <span class="count" id="counter">${state.counter}</span>
      <button onclick="incrementCounter()">+</button>
    </div>

    <h3>Why CSR for Interactive Apps?</h3>
    <ul>
      <li>Instant UI updates (no server round-trip)</li>
      <li>Complex state management in browser</li>
      <li>Real-time user interactions</li>
      <li>No page reloads needed</li>
    </ul>

    <div class="info-box">
      💡 SPAs (Single Page Applications) like Gmail, Facebook, and Figma use CSR
      for their highly interactive interfaces.
    </div>
  `;
}

function renderProductsPage() {
  if (state.loading) {
    return `
      <div class="content-loading">
        <div class="spinner"></div>
        <p>Fetching products from API...</p>
        <small>This is client-side data fetching in action!</small>
      </div>
    `;
  }

  if (!state.products) {
    return `
      <h2>Product Catalog</h2>
      <p>This page fetches data from an API on the <strong>client side</strong>.</p>
      <button class="action-button" onclick="loadProducts()">Load Products</button>

      <div class="highlight">
        When you click "Load Products":
        <ul>
          <li>JavaScript calls the API from your browser</li>
          <li>Data is fetched asynchronously</li>
          <li>UI updates when data arrives</li>
        </ul>
        This is different from SSR where the server fetches data!
      </div>
    `;
  }

  const productsHTML = state.products.map(product => `
    <div class="data-card">
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <div class="price">$${product.price}</div>
      <p><small>Stock: ${product.stock} units</small></p>
    </div>
  `).join('');

  return `
    <h2>Product Catalog</h2>
    <p>These products were fetched by JavaScript running in your browser!</p>
    <button class="action-button" onclick="loadProducts()">Refresh Products</button>

    <div class="data-grid">
      ${productsHTML}
    </div>

    <div class="info-box">
      🌐 Check your browser's Network tab to see the API call made by JavaScript!
    </div>
  `;
}

// Global functions for event handlers
window.incrementCounter = function() {
  state.counter++;
  document.getElementById('counter').textContent = state.counter;
  console.log('Counter:', state.counter);
};

window.decrementCounter = function() {
  state.counter--;
  document.getElementById('counter').textContent = state.counter;
  console.log('Counter:', state.counter);
};

window.loadProducts = async function() {
  state.loading = true;
  render();

  try {
    state.products = await fetchProducts();
  } catch (error) {
    console.error('Failed to load products:', error);
    state.products = [];
  } finally {
    state.loading = false;
    render();
  }
};

// Main render function
function render() {
  const router = window.router;
  const content = router.routes[router.currentRoute]();

  const html = `
    <header>
      <h1>Client-Side Rendering (CSR)</h1>
      <p>🎨 This entire UI was built by JavaScript!</p>
      <nav>
        <button data-route="/" onclick="router.navigate('/')">Home</button>
        <button data-route="/interactive" onclick="router.navigate('/interactive')">Interactive</button>
        <button data-route="/products" onclick="router.navigate('/products')">Products</button>
      </nav>
    </header>

    <main>${content}</main>

    <footer>
      <div class="highlight">
        <strong>⚡ Client-Side Rendering Active</strong><br>
        All rendering happened in your browser. The server only sent HTML shell + JavaScript.
      </div>
      <p>
        <strong>Rendered at:</strong> ${new Date().toLocaleString()}<br>
        <strong>Current route:</strong> ${router.currentRoute}
      </p>
    </footer>
  `;

  document.getElementById('root').innerHTML = html;
  router.updateActiveNav(router.currentRoute);
}

// Initialize app
function initApp() {
  console.log('🚀 Initializing CSR app...');

  // Create router
  window.router = new Router();
  window.router.register('/', renderHomePage);
  window.router.register('/interactive', renderInteractivePage);
  window.router.register('/products', renderProductsPage);

  // Initial render
  render();

  console.log('✅ CSR app initialized!');
  console.log('💡 Notice: The page loaded fast, but content appeared after JS executed');
}

// Wait for DOM to be ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
