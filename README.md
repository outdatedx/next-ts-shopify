# SARGA — Next.js Shopify Template

A production-ready Next.js 15 template for building custom Shopify storefronts with exceptional developer experience.

## Features

- **Next.js 15** with App Router and React Server Components
- **TypeScript** in strict mode with `~/*` path aliases
- **SCSS Modules** with design tokens, mixins, and utilities
- **Bun** as package manager for fast installs
- **Biome** for linting and formatting
- **Shopify Integration** via `@bsmnt/storefront-hooks`
- **CMS Ready** — Pluggable architecture for Prismic, Sanity, or custom
- **SEO Optimized** — Metadata, JSON-LD, Open Graph, Twitter cards

## Getting Started

### 1. Clone and Install

```bash
git clone <your-repo>
cd nextjs-shopify
bun install
```

### 2. Configure Environment

```bash
cp .env.example .env.local
```

Edit `.env.local` with your Shopify credentials:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
SHOPIFY_STOREFRONT_ACCESS_TOKEN=your-storefront-token
```

### 3. Run Development Server

```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Homepage
│   ├── metadata.ts         # Default SEO metadata
│   └── app-hooks.tsx       # Client-side hooks
├── components/
│   ├── cart/               # Cart components
│   ├── layout/             # Header, Footer, SiteShell
│   └── product/            # Product components
├── context/
│   └── use-app-store.ts    # Zustand global store
├── lib/
│   ├── cms/                # CMS adapters (Prismic, Sanity)
│   ├── shopify/            # Shopify client, queries, types
│   ├── constants.ts        # Site configuration
│   ├── ga.tsx              # Google Analytics
│   └── json-ld.tsx         # Structured data
├── storefront/
│   └── hooks.ts            # @bsmnt/storefront-hooks setup
└── styles/
    ├── _variables.scss     # Design tokens
    ├── _mixins.scss        # SCSS mixins
    ├── _utilities.scss     # Utility classes
    └── globals.scss        # Global styles
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `bun dev` | Start development server with Turbopack |
| `bun build` | Build for production |
| `bun start` | Start production server |
| `bun lint` | Run Biome linter |
| `bun lint:fix` | Fix linting issues |
| `bun format` | Format code with Biome |
| `bun typecheck` | Run TypeScript type checking |
| `bun sdk-gen` | Generate Shopify SDK types |

## Styling

This template uses SCSS Modules with a design system. Import variables and mixins in your component styles:

```scss
@use '../../styles/variables' as *;
@use '../../styles/mixins' as *;

.myComponent {
  @include container;
  padding: $space-6;
  color: $color-text;
}
```

## Shopify Integration

The template uses `@bsmnt/storefront-hooks` for cart management:

```tsx
import { useCartQuery, useAddLineItemsToCartMutation } from '~/storefront/hooks'

function MyComponent() {
  const { data: cart } = useCartQuery()
  const addToCart = useAddLineItemsToCartMutation()
  
  // ...
}
```

## CMS Integration

Set `CMS_PROVIDER` in your environment to enable a CMS:

```env
CMS_PROVIDER=prismic  # or 'sanity' or 'none'
```

Then implement the adapter in `src/lib/cms/`.

## SEO

Default metadata is defined in `src/app/metadata.ts`. Use the helper for page-specific metadata:

```tsx
import { generatePageMetadata } from '~/app/metadata'

export const metadata = generatePageMetadata({
  title: 'My Page',
  description: 'Page description',
})
```

## License

MIT
