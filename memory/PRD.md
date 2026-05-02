# IslandFruitGuide — Vite → Astro Migration

## Original Problem Statement
"Convert this website from vite to astro, keep design as much as possible if cant be kept 100%"

## Architecture
- **Framework**: Astro 5 (static output) with `@astrojs/react` islands + `astro:transitions` ClientRouter
- **Styling**: Tailwind v4 via `@tailwindcss/vite` (preserved original `@theme` tokens & dark-mode overrides)
- **Routing**: Astro file-based routing (`src/pages/*.astro`); React page components moved to `src/views/`
- **Auth/DB**: Supabase (anon key wired in `PUBLIC_SUPABASE_URL` / `PUBLIC_SUPABASE_ANON_KEY`)
- **Backend**: FastAPI (PayPal SDK, contact form) — unchanged

## Implemented
**Phase 1 (initial migration)**
- Full Astro scaffolding: `astro.config.mjs`, `tsconfig.json`, `package.json`, `.env`, `BaseLayout.astro`
- 26 Astro page wrappers (21 static + 5 dynamic: `/fruits/[slug]`, `/recipes/[slug]`, `/blog/[slug]`, `/medicinal-leaves/[slug]`, `/checkout/[productId]`, `/ebook/[bookId]`) using `getStaticPaths` from existing data files
- Refactored `App.tsx` to a tiny utility module (`navigate`, `parseRoute`, `Route` type). `navigate()` uses `window.location.assign()` for Astro-compatible navigation.
- Moved 33 React page components from `src/pages/` → `src/views/` to avoid routing conflicts
- `Header` self-contained (derives active route from pathname, manages theme internally)
- Inline FOUC-safe theme bootstrap script in `<head>`
- All React components/data/utilities unchanged

**Phase 2 (polish)**
- Added Astro `<ClientRouter />` for SPA-feel view transitions between pages
- Header now listens to `astro:page-load` event to re-sync active-link highlight after view transitions
- Rewrote `/privacy` and `/terms` as pure Astro markup (no React island on those pages → smaller JS payload)
- Wired up Supabase env vars (`PUBLIC_SUPABASE_URL`, `PUBLIC_SUPABASE_ANON_KEY`)

## Verified
- All routes return HTTP 200 (home, fruits, recipes, about, assistant, blog, store, quiz, privacy, terms, dynamic detail pages)
- Chatbot interactive: "Best fruits for smoothies" → Fruitsy responds with mango, banana, etc.
- View transitions smooth between pages; active nav link highlight updates correctly after transition
- Privacy/Terms pages contain zero React page-level JS; only Header/Footer/Popup shared islands remain
- Design identical to original Vite version

## Backlog
- P2: Convert fruit/recipe/blog detail pages to pure `.astro` markup (saves JS; SEO already fine since Astro SSRs React components by default)
- P2: `@astrojs/sitemap` for auto-generated sitemaps
- P2: Re-add service worker via Astro integration
- P3: Wire LeadMagnetPopup email submission to a real ESP (Mailchimp/Resend)

## Next Action Items
- Confirm Supabase auth flows (login/signup) against your project schema
- Consider `@astrojs/sitemap` for better indexing
