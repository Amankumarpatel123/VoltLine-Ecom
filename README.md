# Voltline — React Microfrontend POC

A production-shaped micro-frontend storefront built with **Webpack 5 Module Federation**.
Three independently buildable and deployable apps are stitched together at runtime
and share **one live cart** across boundaries.

```
┌──────────────────────────────────────────────────────────┐
│  HOST  (:3000)  — shell, layout, routing, shared store     │
│  exposes  host/cartStore   (single source of truth)        │
│                                                            │
│   ┌────────────────────────┐   ┌───────────────────────┐  │
│   │ PRODUCT (:3001)        │   │ CART (:3002)          │  │
│   │ exposes ./ProductApp   │   │ exposes ./CartApp     │  │
│   │ imports host/cartStore │   │ imports host/cartStore│  │
│   └────────────────────────┘   └───────────────────────┘  │
└──────────────────────────────────────────────────────────┘
```

| App     | Port | Role                        | Exposes          | Consumes         |
|---------|------|-----------------------------|------------------|------------------|
| host    | 3000 | Shell, layout, shared store | `./cartStore`    | product, cart    |
| product | 3001 | Product catalog             | `./ProductApp`   | host/cartStore   |
| cart    | 3002 | Cart + checkout summary      | `./CartApp`      | host/cartStore   |

## Why this is "production-shaped"

- **Independent deployability** — each app builds to its own `remoteEntry.js`; you can
  ship `product` without rebuilding `host` or `cart`.
- **Shared singletons** — `react`, `react-dom`, and `zustand` are shared so the page
  loads one React and one store instance. No duplicate bundles, no context mismatches.
- **One source of truth** — the cart store lives in the host and is the *contract*
  between MFEs. Adding an item in `product` updates `cart` and the header instantly.
- **Failure isolation** — every remote is wrapped in an `ErrorBoundary`; a broken
  deploy of one MFE degrades that panel only, not the whole page.
- **Lazy loading** — remotes load on demand behind `Suspense` with skeletons.
- **Environment-driven URLs** — remote locations come from env vars (`PRODUCT_URL`,
  `CART_URL`, `HOST_URL`) so the same code runs in dev, staging, and prod.
- **Standalone dev** — each remote runs on its own with a local store fallback.

## Prerequisites

- Node.js >= 18

## Install

From the repo root (uses npm workspaces — installs all three apps at once):

```bash
npm install
```

## Run all three (the real demo)

```bash
npm start
```

Then open **http://localhost:3000**.
- product dev server: http://localhost:3001
- cart dev server: http://localhost:3002

> Module Federation needs the remotes' `remoteEntry.js` to be reachable. The
> `npm start` script boots product and cart first, then the host.

## Run a single remote in isolation

```bash
npm run start:product   # http://localhost:3001  (local store)
npm run start:cart      # http://localhost:3002  (seeded local store)
```

These use `STANDALONE=true`, which aliases `host/cartStore` to a local store so the
remote works with no host present.

## Production build

```bash
npm run build      # builds product, then cart, then host
npm run serve      # serves the built dist/ folders on 3000/3001/3002
```

For real deployments, set the remote URLs at build time:

```bash
PRODUCT_URL=https://product.cdn.example.com \
CART_URL=https://cart.cdn.example.com \
npm run build --workspace host
```

## Project layout

```
microfrontend-poc/
├── package.json              # workspaces + orchestration scripts
├── host/
│   ├── webpack.config.js     # remotes: product, cart | exposes: ./cartStore
│   └── src/
│       ├── store/cartStore.js        # shared zustand store (source of truth)
│       ├── components/
│       │   ├── Header.jsx            # live cart count
│       │   ├── ErrorBoundary.jsx     # failure isolation
│       │   └── RemoteLoader.jsx      # ErrorBoundary + Suspense
│       └── App.jsx                   # lazy-mounts product + cart
├── product/
│   ├── webpack.config.js     # exposes: ./ProductApp
│   └── src/                  # catalog UI, imports host/cartStore
└── cart/
    ├── webpack.config.js     # exposes: ./CartApp
    └── src/                  # cart UI, imports host/cartStore
```

## How the shared cart works

1. `host` defines a zustand store and exposes it as `host/cartStore`.
2. `zustand` is a **shared singleton**, so when `product` and `cart` import
   `host/cartStore`, they receive the *same* store instance the host created.
3. `product` calls `addItem()`; `cart` and the header read the same state and
   re-render — across three separately built applications.

## Extending toward real production

- **Routing**: add React Router in the host; lazy-load remotes per route.
- **Types**: add TypeScript + `@module-federation/typescript` for cross-MFE types.
- **Versioned contracts**: publish the store's shape as a versioned package.
- **Dynamic remotes**: load the remote registry at runtime instead of build time.
- **Observability**: wire `ErrorBoundary.componentDidCatch` to Sentry/Datadog.
- **CI/CD**: one pipeline per app; deploy `remoteEntry.js` to a CDN independently.
