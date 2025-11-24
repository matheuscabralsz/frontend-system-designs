# Static Site Generation (SSG)

A minimal implementation of Static Site Generation without frameworks or complex dependencies.

## What is SSG?

Static Site Generation pre-builds HTML pages at build time. When a user requests a page, the server delivers pre-rendered HTML instantly - no server-side processing required.

## How It Works

1. Content is stored as JSON files in `content/`
2. Build script reads JSON and generates HTML using templates
3. Static HTML files are written to `public/`
4. Deploy the `public/` folder to any static host

## Project Structure

```
ssg/
├── content/           # JSON content files
│   ├── index.json
│   └── about.json
├── src/
│   └── build.js      # Build script
├── public/           # Generated HTML (created on build)
└── package.json
```

## Usage

**Build the site:**
```bash
npm run build
```

**View the site locally:**
```bash
npm run serve
```

Then open http://localhost:3000

## Benefits

- **Fast**: HTML is pre-rendered, no server processing
- **SEO-friendly**: Search engines can easily crawl static HTML
- **Cheap hosting**: Deploy to any static file host (Netlify, Vercel, GitHub Pages, S3)
- **Secure**: No database or server-side code to exploit
- **Reliable**: Files rarely fail to serve

## Trade-offs

- **Build required**: Content changes require rebuilding and redeploying
- **Not personalized**: Same content for all users
- **Build time grows**: More pages = longer build times
- **No real-time data**: Content is static until next build

## When to Use SSG

- Blogs and documentation
- Marketing websites
- Product landing pages
- Portfolio sites
- Any content that doesn't change per-request

## When NOT to Use SSG

- User-specific dashboards
- Real-time data displays
- Frequently changing content (use ISR instead)
- Personalized experiences

## Adding Content

Create a new JSON file in `content/`:

```json
{
  "title": "My New Page",
  "date": "2025-11-24",
  "body": "<p>Your content here</p>",
  "items": ["List", "Of", "Items"]
}
```

Run `npm run build` and the page will be generated as `my-new-page.html`.
