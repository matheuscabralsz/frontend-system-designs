# Frontend System Design

Practical implementations of frontend system design concepts, treating the browser as a distributed system.

Based on [Frontend System Design: 21 Essential Concepts](https://newsletter.systemdesign.one/p/frontend-system-design?ref=dailydev).

## Implementations

### Rendering Models

| Concept | Description | Location |
|---------|-------------|----------|
| SSG | Pre-built HTML at build time | `/rendering/ssg` |
| ISR | SSG with scheduled updates | `/rendering/isr` |
| SSR | On-demand page generation | `/rendering/ssr` |
| CSR | Browser-based rendering | `/rendering/csr` |

## Getting Started

Each example is standalone. Navigate to any directory and run:

```bash
npm install
npm start
```

## License

MIT
