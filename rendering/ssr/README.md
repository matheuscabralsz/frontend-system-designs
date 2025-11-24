# Server-Side Rendering (SSR)

A minimal implementation demonstrating SSR concepts without frameworks.

## What is SSR?

Server-Side Rendering generates HTML on the server **for every request**. When a user visits a page:

1. Browser sends request to server
2. Server fetches necessary data (database, APIs, etc.)
3. Server renders complete HTML with that data
4. Server sends HTML to browser
5. Browser displays the page immediately

## How It Works

```
User Request → Server
                 ↓
              Fetch Data (DB, APIs)
                 ↓
              Render HTML
                 ↓
             Send to Browser
                 ↓
            Page Displayed ✅
```

Every request = Fresh render with current data!

## Project Structure

```
ssr/
├── src/
│   ├── server.js      # SSR server with routing
│   ├── templates.js   # HTML templates and rendering
│   └── data.js        # Simulated data sources (DB, API)
└── package.json
```

## Usage

**Start the SSR server:**
```bash
npm start
```

**Visit the pages:**
- http://localhost:3000 - Home page
- http://localhost:3000/dashboard - User dashboard with stats
- http://localhost:3000/api-demo - API data fetching demo

**See SSR in action:**
1. Open browser DevTools → Network tab
2. Visit any page
3. Look at the HTML response - it's fully rendered!
4. Refresh multiple times - see fresh data on each request
5. Check server logs - see rendering happening server-side

## Key Concepts Demonstrated

### 1. Request-Time Rendering

Every request triggers server-side rendering. See this in `src/server.js:42-72`.

```javascript
// On EVERY request:
const stats = await getUserStats(userId);  // Fetch data
const content = renderDashboard(stats);    // Render HTML
res.end(html);                              // Send to browser
```

### 2. Dynamic Data Fetching

Server fetches data before rendering. See `src/data.js:24-35` for simulated database queries.

**Real-world equivalents:**
```javascript
// Database query
const user = await db.users.findById(userId);

// External API
const weather = await fetch('api.weather.com').then(r => r.json());

// Microservice
const recommendations = await recommendationService.get(userId);
```

### 3. User Sessions & Personalization

Each user gets personalized content. See `src/server.js:29-38`.

- Cookies track user sessions
- Different users see different data
- Authentication happens server-side (secure!)

### 4. No Caching

SSR responses use `Cache-Control: no-store` because content is dynamic and user-specific.

See `src/server.js:81-84`.

## Benefits of SSR

**SEO-Friendly**: Search engines see full HTML content
```html
<!-- What Google sees with SSR: -->
<h1>Your Dashboard</h1>
<div>Total Views: 1,234</div>  <!-- Real data! -->
```

**No Loading Spinners**: Data is included in initial HTML
- SSR: Content visible immediately
- CSR: Blank page → Loading → Content

**Personalized**: Each user gets their own render
- Dashboard shows YOUR stats
- Recommendations based on YOUR preferences
- Secure data stays on server

**Works Without JS**: Page is functional even if JavaScript fails

## Trade-offs

**Server Load**: Every request requires processing
- SSG: Serve static file (0.1ms)
- SSR: Fetch data + render (50-200ms)

**Slower TTFB**: Time to first byte is higher
- Must wait for data fetching + rendering
- Can't serve from CDN edge

**Scaling Costs**: More servers needed for high traffic
- 1000 req/sec × 100ms render = Need powerful servers
- SSG serves 1000 req/sec with a single CDN

**No Stale Content**: Can't fall back to cached version if APIs are slow

## When to Use SSR

Use SSR when you need:

- **User-specific content**: Dashboards, account pages, personalized feeds
- **Fresh data**: Stock prices, inventory, user-generated content
- **SEO + Dynamic data**: Product pages with real-time pricing
- **Server-side authentication**: Sensitive data that shouldn't touch client
- **Localization**: Content in user's language/region

**Examples:**
- Netflix: Personalized recommendations
- Twitter/X: User-specific timeline
- Amazon: Product pages with current prices
- Banking apps: Account balances and transactions

## When NOT to Use SSR

Avoid SSR when:

- **Content rarely changes**: Use SSG (blogs, documentation)
- **Content updates periodically**: Use ISR (e-commerce products)
- **Public static content**: Use SSG + CDN
- **Client-side interactions dominate**: Use CSR
- **Very high traffic + static content**: SSG scales better

## Performance Comparison

| Metric | SSG | ISR | **SSR** | CSR |
|--------|-----|-----|---------|-----|
| TTFB | ⚡ 10ms | ⚡ 10ms | 🐌 100ms | ⚡ 10ms |
| FCP | ⚡ Fast | ⚡ Fast | ⚡ Fast | 🐌 Slow |
| Data Freshness | ❌ Stale | 🟡 Periodic | ✅ Always | ✅ Always |
| SEO | ✅ Great | ✅ Great | ✅ Great | ❌ Poor |
| Server Load | ✅ None | ✅ Low | ❌ High | ✅ None |
| Personalization | ❌ No | ❌ No | ✅ Yes | ✅ Yes |

## Testing SSR Behavior

**1. View server-rendered HTML:**
```bash
curl http://localhost:3000/dashboard
```
You'll see complete HTML with data - no loading states!

**2. Observe server logs:**
Each request shows:
- Request ID
- User session
- Data fetching
- Render time

**3. Test different users:**
- Open in normal browser → Get userId cookie
- Open in incognito → Different userId
- See different data for each session!

**4. Measure performance:**
```bash
# Time how long server takes to respond
time curl http://localhost:3000/dashboard
```

## Real-World SSR Frameworks

This example uses plain Node.js. In production, use:

- **Next.js**: `getServerSideProps()` for SSR pages
- **Nuxt.js**: `asyncData()` or `fetch()` hooks
- **SvelteKit**: `load()` function with server option
- **Remix**: `loader()` functions run on server
- **Astro**: Server endpoints with SSR mode

**Next.js example:**
```javascript
// Runs on server for each request
export async function getServerSideProps(context) {
  const stats = await fetchUserStats(context.params.userId);
  return { props: { stats } };
}
```

## Debugging SSR

**Common issues:**

1. **Slow responses**: Check data fetching time
   - Add logging to see which queries are slow
   - Optimize database queries
   - Add caching layer (Redis)

2. **Server errors**: Check logs in `src/server.js`
   - Handle API failures gracefully
   - Add error boundaries

3. **Memory leaks**: Long-running SSR servers
   - Monitor memory usage
   - Restart servers periodically
   - Fix global state issues

## Advanced: SSR + Hydration

In real apps, SSR is often combined with client-side hydration:

1. Server renders HTML
2. Browser displays HTML (instant!)
3. JavaScript downloads
4. React/Vue "hydrates" HTML (makes it interactive)

This gives you:
- Fast initial load (SSR)
- Rich interactions (client-side JS)
- SEO benefits (full HTML)

This example doesn't include hydration to keep it simple.
