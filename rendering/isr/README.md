# Incremental Static Regeneration (ISR)

A minimal implementation demonstrating ISR concepts without frameworks.

## What is ISR?

ISR combines the speed of Static Site Generation with the ability to update pages incrementally. Pages are:

1. **Pre-rendered** at build time (like SSG)
2. **Revalidated** on a schedule (e.g., every 10 seconds)
3. **Served stale** while regenerating in the background
4. **Updated individually** without rebuilding the entire site

## How It Works

```
User Request → Is page stale?
                ├─ NO → Serve cached page (fast!)
                └─ YES → Serve cached page (still fast!)
                         + Regenerate in background
                         + Next request gets fresh page
```

This is called **stale-while-revalidate** pattern.

## Project Structure

```
isr/
├── content/           # JSON content files
│   ├── index.json
│   └── products.json
├── src/
│   ├── generator.js  # Page generation logic
│   ├── build.js      # Initial build script
│   └── server.js     # ISR server with revalidation
├── public/           # Generated HTML (created on build)
├── .cache/           # Metadata about when pages were generated
└── package.json
```

## Usage

**1. Build the site initially:**
```bash
npm run build
```

**2. Start the ISR server:**
```bash
npm start
```

**3. Test ISR in action:**
- Visit http://localhost:3000
- Note the "Generated at" timestamp in the footer
- Wait 10 seconds (the revalidation interval)
- Refresh the page
- Check server logs - you'll see background regeneration
- Refresh again - new timestamp!

## Key Concepts Demonstrated

### 1. Stale-While-Revalidate

When a page is older than 10 seconds:
- Server immediately returns the stale page (fast response)
- Triggers background regeneration
- Next request gets the fresh page

See this in `src/server.js:43-72`

### 2. Cache Metadata

Each page has metadata tracking when it was generated:
```json
{
  "slug": "products",
  "generatedAt": 1732420910663
}
```

This allows the server to determine if revalidation is needed.

### 3. Background Regeneration

Pages regenerate asynchronously without blocking requests. Multiple simultaneous requests don't trigger duplicate regeneration.

See `src/server.js:21-42`

## Configuration

**Revalidation Interval**: Set in `src/server.js:8`
```javascript
const REVALIDATE_SECONDS = 10;
```

Try different values:
- `5` = More frequent updates, more regeneration
- `60` = Less frequent updates, better performance
- `3600` = Hourly updates

## Benefits of ISR

- **Fast**: Pages are pre-rendered (like SSG)
- **Fresh**: Content updates without full rebuilds
- **Scalable**: Only regenerate what changed
- **Resilient**: Stale content better than no content
- **Efficient**: Background regeneration doesn't block requests

## When to Use ISR

- **E-commerce product pages**: Prices/inventory update occasionally
- **Blog posts**: Fix typos without rebuilding 1000 pages
- **Documentation**: Update specific pages as needed
- **News sites**: Articles update but not every second
- **Marketing pages**: A/B test updates

## When NOT to Use ISR

- **User dashboards**: Content is per-user (use SSR)
- **Real-time data**: Stock prices, live scores (use CSR + WebSockets)
- **Rarely updated content**: Pure SSG is simpler
- **Frequently changing**: If every request needs fresh data (use SSR)

## Comparison with Other Rendering Strategies

| Strategy | Speed | Freshness | Build Time | Server Load |
|----------|-------|-----------|------------|-------------|
| SSG      | ⚡⚡⚡   | ❌ Stale   | 🐌 Slow     | ✅ None     |
| **ISR**  | ⚡⚡⚡   | ✅ Fresh   | ⚡ Fast     | ✅ Low      |
| SSR      | 🐌 Slow | ✅ Fresh   | ✅ None    | 🐌 High     |
| CSR      | 🐌 Slow | ✅ Fresh   | ⚡ Fast     | ✅ None     |

## Advanced: On-Demand Revalidation

In production ISR (like Next.js), you can also:
- Trigger revalidation via API endpoint
- Revalidate on content updates (webhook from CMS)
- Set different revalidation times per page

This example uses time-based revalidation for simplicity.

## Testing the Revalidation

**Terminal 1: Watch server logs**
```bash
npm start
```

**Terminal 2: Make requests**
```bash
# First request - page is fresh
curl http://localhost:3000

# Wait 11 seconds
sleep 11

# Second request - triggers background regeneration
curl http://localhost:3000

# Third request - gets regenerated page
curl http://localhost:3000
```

Watch the logs to see ISR in action!
