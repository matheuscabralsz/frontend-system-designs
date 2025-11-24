// Simple template rendering utilities

function renderTemplate(template, data) {
  return template.replace(/\{\{(\w+)\}\}/g, (match, key) => {
    return data[key] !== undefined ? data[key] : '';
  });
}

// Base layout template
const layoutTemplate = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{{title}}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: system-ui, -apple-system, sans-serif;
      max-width: 900px;
      margin: 0 auto;
      padding: 2rem;
      line-height: 1.6;
      background: #f5f5f5;
    }
    header {
      background: white;
      padding: 1.5rem;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      margin-bottom: 2rem;
    }
    nav { margin-top: 1rem; }
    nav a {
      margin-right: 1rem;
      color: #0066cc;
      text-decoration: none;
    }
    nav a:hover { text-decoration: underline; }
    main {
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    h1 { color: #333; margin-bottom: 0.5rem; }
    h2 { color: #555; margin: 1.5rem 0 1rem; }
    .user-badge {
      display: inline-block;
      background: #e3f2fd;
      color: #1976d2;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      font-weight: 500;
    }
    .meta {
      color: #666;
      font-size: 0.9rem;
      padding: 0.75rem;
      background: #f9f9f9;
      border-left: 3px solid #2196f3;
      margin: 1rem 0;
    }
    .stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1rem;
      margin: 1.5rem 0;
    }
    .stat-card {
      background: #f5f5f5;
      padding: 1rem;
      border-radius: 4px;
      border-left: 4px solid #4caf50;
    }
    .stat-label { font-size: 0.85rem; color: #666; }
    .stat-value { font-size: 1.5rem; font-weight: bold; color: #333; }
    footer {
      margin-top: 2rem;
      padding: 1.5rem;
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      color: #666;
      font-size: 0.9rem;
    }
    .highlight {
      background: #fff3cd;
      padding: 1rem;
      border-left: 4px solid #ffc107;
      margin: 1rem 0;
    }
    ul { margin: 0.5rem 0 0.5rem 2rem; }
    li { margin: 0.5rem 0; }
  </style>
</head>
<body>
  <header>
    <h1>Server-Side Rendering (SSR)</h1>
    {{userInfo}}
    <nav>
      <a href="/">Home</a>
      <a href="/dashboard">Dashboard</a>
      <a href="/api-demo">API Demo</a>
    </nav>
  </header>
  <main>
    {{content}}
  </main>
  <footer>
    <div class="meta">
      <strong>⚡ Rendered on server at:</strong> {{renderTime}}<br>
      <strong>🔄 Request ID:</strong> {{requestId}}
    </div>
    <p class="highlight">
      This page was rendered on the server for THIS specific request.
      Refresh to see it rendered again with fresh data!
    </p>
  </footer>
</body>
</html>`;

// Home page content
function renderHomePage(user) {
  return `
    <h2>What is Server-Side Rendering?</h2>
    <p>SSR generates HTML on the server for <strong>every request</strong>. Each time you visit this page, the server processes your request and sends back freshly rendered HTML.</p>

    <h2>How SSR Works</h2>
    <ul>
      <li>User makes a request to the server</li>
      <li>Server fetches data (database, APIs, etc.)</li>
      <li>Server renders HTML with that data</li>
      <li>Complete HTML is sent to the browser</li>
      <li>Page is immediately visible (good for SEO!)</li>
    </ul>

    <h2>Benefits of SSR</h2>
    <ul>
      <li><strong>Fresh data</strong> - Every request gets current data</li>
      <li><strong>Personalized</strong> - Different content per user</li>
      <li><strong>SEO-friendly</strong> - Search engines see full content</li>
      <li><strong>No client-side JS needed</strong> - Works without JavaScript</li>
      <li><strong>Secure</strong> - Sensitive logic stays on server</li>
    </ul>

    <h2>Trade-offs</h2>
    <ul>
      <li><strong>Server load</strong> - Every request requires processing</li>
      <li><strong>Slower than SSG/ISR</strong> - Can't serve pre-rendered HTML</li>
      <li><strong>Scaling costs</strong> - Need more servers for traffic spikes</li>
      <li><strong>TTFB</strong> - Time to first byte is slower</li>
    </ul>
  `;
}

// Dashboard page content
function renderDashboard(user, stats) {
  return `
    <h2>Your Personal Dashboard</h2>
    <p>This dashboard is rendered specifically for you, ${user.name}!</p>

    <div class="stats">
      <div class="stat-card">
        <div class="stat-label">Total Views</div>
        <div class="stat-value">${stats.views}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Posts Created</div>
        <div class="stat-value">${stats.posts}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Last Login</div>
        <div class="stat-value">${stats.lastLogin}</div>
      </div>
    </div>

    <h2>Why SSR for Dashboards?</h2>
    <ul>
      <li><strong>User-specific data</strong> - Each user sees their own data</li>
      <li><strong>Always fresh</strong> - Data is fetched on every request</li>
      <li><strong>Secure</strong> - Authentication happens server-side</li>
      <li><strong>No loading spinners</strong> - HTML arrives with data</li>
    </ul>

    <p class="meta">
      💡 Notice how refreshing this page shows different random stats?
      That's SSR fetching fresh data on every request!
    </p>
  `;
}

// API demo page content
function renderApiDemo(apiData) {
  return `
    <h2>API Data Fetching Demo</h2>
    <p>This page fetches data from a simulated API on <strong>every request</strong>.</p>

    <div class="meta">
      <strong>API Response:</strong><br>
      <code>Product: ${apiData.product}</code><br>
      <code>Price: $${apiData.price}</code><br>
      <code>Stock: ${apiData.stock} units</code><br>
      <code>Fetched at: ${apiData.fetchedAt}</code>
    </div>

    <h2>SSR vs Other Strategies for API Data</h2>
    <ul>
      <li><strong>SSR</strong> - Fetches on server, HTML includes data, slower response but SEO-friendly</li>
      <li><strong>CSR</strong> - Browser fetches after page loads, fast initial load but bad for SEO</li>
      <li><strong>SSG</strong> - Data baked in at build time, super fast but stale</li>
      <li><strong>ISR</strong> - Cached with periodic updates, balance of speed and freshness</li>
    </ul>

    <p class="highlight">
      🔄 Refresh this page to simulate a new API call and see updated data!
    </p>
  `;
}

function renderLayout(title, content, user, requestId) {
  const userInfo = user ?
    `<div class="user-badge">👤 ${user.name} (${user.role})</div>` :
    '<div class="user-badge">👤 Guest</div>';

  return renderTemplate(layoutTemplate, {
    title,
    content,
    userInfo,
    renderTime: new Date().toLocaleString(),
    requestId
  });
}

module.exports = {
  renderHomePage,
  renderDashboard,
  renderApiDemo,
  renderLayout
};
