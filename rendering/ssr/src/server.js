#!/usr/bin/env node

const http = require('http');
const crypto = require('crypto');
const { renderHomePage, renderDashboard, renderApiDemo, renderLayout } = require('./templates');
const { getCurrentUser, getUserStats, fetchProductData } = require('./data');

const PORT = process.env.PORT || 3000;

// Simple cookie parser
function parseCookies(cookieHeader) {
  const cookies = {};
  if (!cookieHeader) return cookies;

  cookieHeader.split(';').forEach(cookie => {
    const [key, value] = cookie.trim().split('=');
    cookies[key] = value;
  });

  return cookies;
}

// SSR server - renders HTML for every request
const server = http.createServer(async (req, res) => {
  const url = req.url.split('?')[0];
  const requestId = crypto.randomBytes(4).toString('hex');
  const startTime = Date.now();

  console.log(`\n📥 [${requestId}] ${req.method} ${url}`);

  // Parse cookies for user session
  const cookies = parseCookies(req.headers.cookie);
  let userId = cookies.userId;

  // Simulate user session (in production, would validate session token)
  if (!userId) {
    userId = crypto.randomBytes(8).toString('hex');
    console.log(`   🆕 New user session: ${userId}`);
  } else {
    console.log(`   👤 Existing user: ${userId}`);
  }

  // Get current user
  const user = getCurrentUser(userId);

  try {
    let html;

    switch (url) {
      case '/':
        console.log(`   🏠 Rendering home page...`);
        const homeContent = renderHomePage(user);
        html = renderLayout('SSR - Home', homeContent, user, requestId);
        break;

      case '/dashboard':
        console.log(`   📊 Fetching user stats for dashboard...`);
        // Simulate async data fetching (database query, API call, etc.)
        const stats = await getUserStats(userId);
        console.log(`   ✅ Stats fetched: ${JSON.stringify(stats)}`);

        const dashboardContent = renderDashboard(user, stats);
        html = renderLayout('SSR - Dashboard', dashboardContent, user, requestId);
        break;

      case '/api-demo':
        console.log(`   🌐 Calling external API...`);
        // Simulate API call
        const apiData = await fetchProductData();
        console.log(`   ✅ API data received: ${apiData.product}`);

        const apiContent = renderApiDemo(apiData);
        html = renderLayout('SSR - API Demo', apiContent, user, requestId);
        break;

      default:
        console.log(`   ❌ Page not found`);
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404 - Page Not Found</h1><p><a href="/">Go Home</a></p>');
        return;
    }

    const renderTime = Date.now() - startTime;
    console.log(`   ⚡ Rendered in ${renderTime}ms`);

    // Send response with cookie
    res.writeHead(200, {
      'Content-Type': 'text/html',
      'Set-Cookie': `userId=${userId}; HttpOnly; Max-Age=86400`, // 24 hours
      'Cache-Control': 'no-store' // Don't cache SSR responses
    });
    res.end(html);

  } catch (error) {
    console.error(`   💥 Error: ${error.message}`);
    res.writeHead(500, { 'Content-Type': 'text/html' });
    res.end('<h1>500 - Internal Server Error</h1>');
  }
});

server.listen(PORT, () => {
  console.log(`\n🚀 SSR Server running at http://localhost:${PORT}`);
  console.log(`\n📖 Available routes:`);
  console.log(`   • http://localhost:${PORT}/          (Home)`);
  console.log(`   • http://localhost:${PORT}/dashboard (User Dashboard)`);
  console.log(`   • http://localhost:${PORT}/api-demo  (API Fetching Demo)`);
  console.log(`\n💡 Each request is rendered fresh on the server!\n`);
});
