# Client-Side Rendering (CSR)

A minimal implementation demonstrating CSR concepts with vanilla JavaScript.

## What is CSR?

Client-Side Rendering sends a minimal HTML shell to the browser. JavaScript then:

1. Downloads and executes in the browser
2. Builds the DOM dynamically
3. Fetches data from APIs
4. Handles routing and user interactions

All rendering happens in the **browser**, not the server.

## How It Works

```
Browser Request → Server
                   ↓
              HTML Shell (nearly empty)
              + JavaScript files
                   ↓
               Browser ⬇
                   ↓
           JavaScript Executes
                   ↓
           Fetches Data (API)
                   ↓
           Builds DOM
                   ↓
           Page Visible ✅
```

## Project Structure

```
csr/
├── public/
│   ├── index.html    # Minimal HTML shell
│   ├── app.js        # Client-side application
│   └── styles.css    # Styling
├── src/
│   └── server.js     # Static file + API server
└── package.json
```

## Usage

**Start the server:**
```bash
npm start
```

**Visit the app:**
http://localhost:3000

**Try these:**
1. Open DevTools → Network tab
2. Reload the page
3. See the sequence: HTML → JS → CSS → API calls
4. View page source - notice the HTML is nearly empty!

## Key Concepts Demonstrated

### 1. Minimal HTML Shell

The server sends almost no HTML content. See `public/index.html:13-19`:

```html
<div id="root">
  <div class="loading">Loading...</div>
</div>
<script src="/app.js"></script>
```

That's it! JavaScript builds everything else.

### 2. Client-Side Rendering

JavaScript builds the entire UI in the browser. See `public/app.js:118-139`.

```javascript
function render() {
  const html = `<header>...</header><main>...</main>`;
  document.getElementById('root').innerHTML = html;
}
```

### 3. Client-Side Routing

Navigation happens without page reloads. See `public/app.js:4-23`.

```javascript
router.navigate('/products'); // No server request!
```

The browser URL changes, but no new HTML is fetched from the server.

### 4. Client-Side Data Fetching

Browser makes API calls to fetch data. See `public/app.js:39-45`.

```javascript
// This runs in the BROWSER
const response = await fetch('/api/products');
const products = await response.json();
```

### 5. Rich Interactivity

State updates happen instantly without server involvement. Try the counter demo - it's all client-side!

## Benefits of CSR

**Fast Server Response**: Minimal HTML = quick TTFB
- Server just sends static files
- No server-side rendering needed
- Easy to cache and serve from CDN

**Rich Interactivity**: Full JavaScript capabilities
- Instant UI updates
- Complex state management
- Smooth animations
- No page reloads

**Decoupled Architecture**: Frontend ↔ API
- Frontend and backend developed independently
- API can serve multiple clients (web, mobile, etc.)
- Easy to scale separately

**Reduced Server Load**: No rendering on server
- Server only serves static files + JSON
- Can handle more concurrent users
- Cheaper infrastructure

## Trade-offs

**Poor SEO**: Search engines struggle with CSR

```html
<!-- What Google sees: -->
<div id="root"></div>
<script src="app.js"></script>

<!-- NO content! Bad for SEO -->
```

**Slow First Contentful Paint**: Must wait for JavaScript

```
Request → HTML (10ms) → Parse HTML → Download JS (500ms)
→ Execute JS (200ms) → Fetch Data (300ms) → Render (50ms)
Total: ~1060ms until content visible
```

Compare to SSR: ~100ms until content visible

**Large JavaScript Bundles**: More to download
- React app: ~100KB+ (gzipped)
- Vue app: ~80KB+ (gzipped)
- Vanilla: Lighter, but still significant

**Loading States Required**: Data comes after render
- Must show spinners/skeletons
- Users see blank page initially
- Can feel slow on slow networks

**JavaScript Required**: No fallback
- If JS fails to load, app is broken
- Older browsers may not work
- Screen readers may struggle

## When to Use CSR

Use CSR for:

- **Internal dashboards**: SEO doesn't matter, interactivity does
- **Single-page apps (SPAs)**: Gmail, Figma, Notion-like apps
- **Authenticated apps**: User-specific content anyway
- **Highly interactive tools**: Drawing apps, editors, games
- **Real-time apps**: Chat, collaboration tools

**Examples:**
- Gmail: Email client (doesn't need SEO)
- Figma: Design tool (highly interactive)
- Spotify Web: Music player (authenticated)
- Slack: Team chat (real-time)

## When NOT to Use CSR

Avoid CSR for:

- **Marketing websites**: Need SEO (use SSG/SSR)
- **Blogs**: Content needs to be indexed (use SSG)
- **E-commerce product pages**: SEO critical (use SSR/ISR)
- **News sites**: Content-heavy, SEO important (use SSR)
- **Public documentation**: Needs to be searchable (use SSG)

## Performance Comparison

| Metric | SSG | ISR | SSR | **CSR** |
|--------|-----|-----|-----|---------|
| TTFB | ⚡ 10ms | ⚡ 10ms | 🐌 100ms | ⚡ 10ms |
| FCP | ⚡ Fast | ⚡ Fast | ⚡ Fast | 🐌 Slow |
| TTI | ⚡ Fast | ⚡ Fast | 🐌 Slow | 🐌 Slow |
| SEO | ✅ Great | ✅ Great | ✅ Great | ❌ Poor |
| Interactivity | 🐌 Hydration | 🐌 Hydration | 🐌 Hydration | ⚡ Instant |
| Server Load | ✅ None | ✅ Low | ❌ High | ✅ None |

## Testing CSR Behavior

**1. View the empty HTML:**
```bash
curl http://localhost:3000
```

You'll see minimal HTML - almost no content!

**2. Check what search engines see:**

Right-click → "View Page Source" - this is what Google sees. Notice the content is missing because it's added by JavaScript.

**3. Disable JavaScript:**

Browser DevTools → Settings → Disable JavaScript → Reload

The page will be broken! CSR requires JavaScript.

**4. Monitor network activity:**

DevTools → Network tab → Reload

Watch the sequence:
1. HTML loads (fast!)
2. CSS loads
3. JavaScript loads
4. API calls start (after JS executes)

**5. Measure performance:**

DevTools → Lighthouse → Run audit

Notice:
- Fast TTFB ✅
- Slow FCP ❌
- SEO score low ❌

## Real-World CSR Frameworks

This example uses vanilla JavaScript. In production, use:

- **React**: Most popular, great ecosystem
- **Vue**: Simpler learning curve
- **Svelte**: Compiles away framework overhead
- **Angular**: Full-featured framework
- **Solid**: Reactive performance

**React example:**
```javascript
function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('/api/products')
      .then(r => r.json())
      .then(setProducts);
  }, []);

  return <ProductList products={products} />;
}
```

## Improving CSR Performance

**1. Code Splitting**: Load only needed code
```javascript
// Load routes dynamically
const ProductPage = lazy(() => import('./ProductPage'));
```

**2. Skeleton Screens**: Show placeholders while loading
```html
<div class="skeleton">Loading...</div>
```

**3. Optimize Bundle Size**: Remove unused code
- Tree shaking
- Lazy loading
- Code splitting

**4. Use Service Workers**: Cache assets for offline
```javascript
self.addEventListener('fetch', event => {
  event.respondWith(caches.match(event.request));
});
```

**5. Prefetch Data**: Start fetching before needed
```javascript
<link rel="prefetch" href="/api/products">
```

## CSR + SEO Solutions

If you need CSR but also SEO:

**Option 1: Pre-rendering**
- Build static HTML for important pages
- Serve to search engines
- CSR for users

**Option 2: Hybrid rendering**
- SSR for first page load (SEO)
- CSR for navigation (speed)
- Next.js, Nuxt.js do this

**Option 3: Dynamic rendering**
- Detect search engine bots
- Serve SSR to bots
- CSR to users

## Advanced: CSR + Service Workers

Combine CSR with service workers for offline-first apps:

```javascript
// Service worker caches app shell
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open('app-v1').then(cache => {
      return cache.addAll([
        '/',
        '/app.js',
        '/styles.css'
      ]);
    })
  );
});
```

This enables:
- Offline functionality
- Instant loads on repeat visits
- Background sync
- Push notifications

## Summary

CSR is best for:
- **Interactive apps** where SEO doesn't matter
- **Authenticated experiences** (dashboards, tools)
- **Real-time collaboration** (chat, docs)

Avoid CSR for:
- **Public content** that needs SEO
- **Marketing pages** (use SSG)
- **Slow networks** (bundle size matters)

The key insight: CSR trades initial load speed and SEO for rich interactivity and reduced server load.
