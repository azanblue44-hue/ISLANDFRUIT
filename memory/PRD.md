# IslandFruitGuide — Vite → Astro Migration

## Original Problem Statement
"Convert this website from vite to astro, keep design as much as possible if cant be kept 100%"

The user provided a complete React + Vite + TypeScript fruit encyclopedia website (61 source files, ~15K LOC) with custom client-side routing, Supabase auth, PayPal checkout, and a rule-based AI chatbot.

## Architecture
- **Framework**: Astro 5 (static output) with `@astrojs/react` integration
- **UI**: React 19 components rendered as Astro islands (`client:load` / `client:idle`)
- **Styling**: Tailwind v4 via `@tailwindcss/vite` (preserving original `@theme` tokens & dark-mode overrides)
- **Routing**: Astro file-based routing (`src/pages/*.astro`); React page components moved to `src/views/`
- **Backend**: FastAPI (PayPal SDK, contact form) — unchanged

## What's been implemented (2026-01-XX)
- Replaced Vite/CRA setup with Astro project structure (package.json, astro.config.mjs, tsconfig.json)
- Created `src/layouts/BaseLayout.astro` with full SEO head, fonts preconnect, schema.org JSON-LD, inline FOUC-safe theme bootstrap, Header/Footer/LeadMagnet popup as islands
- Created Astro page wrappers for all 25+ routes (static + 6 dynamic: `/fruits/[slug]`, `/recipes/[slug]`, `/blog/[slug]`, `/medicinal-leaves/[slug]`, `/checkout/[productId]`, `/ebook/[bookId]`) using `getStaticPaths` from existing data files
- Refactored `App.tsx` from a router component to a tiny utility module exposing `Route`, `parseRoute`, `navigate`. `navigate()` now uses `window.location.assign()` (real browser navigation) so each page is a separate Astro document.
- Made `Header` self-contained: derives `currentRoute` from `window.location.pathname` and manages theme state internally (no longer needs props from App).
- Moved 33 React page components from `src/pages/` → `src/views/` to avoid Astro routing conflicts; updated all `.astro` imports.
- Updated supabase client to read `PUBLIC_SUPABASE_URL` / `PUBLIC_SUPABASE_ANON_KEY` (Astro env convention).
- All other React components (FruitCard, RecipeCard, BookCovers, OptimizedImage, Breadcrumb, etc.) and all data files / utility modules kept **unchanged**.

## Verified
- All static & dynamic routes return HTTP 200 (home, fruits, recipes, about, assistant, blog, store, quiz, privacy, terms, fruits/mango, recipes/tropical-mango-chutney, blog/soursop-...)
- Chatbot is fully interactive: typed "Health benefits of soursop" → received Fruitsy's contextual response
- Header navigation works (real browser navigation), active route correctly highlighted post-load
- Design is identical to the original Vite version (sticky header, hero with floating fruit images, search box, category grid, all CTAs)

## Backlog / Next Items
- P1: Add Astro view-transitions for smoother SPA-like navigation (`<ViewTransitions />`)
- P1: Generate dynamic sitemap from data files via `@astrojs/sitemap` integration
- P2: Convert frequently-visited static pages (Privacy, Terms, About) to pure Astro markup (drop React island) for smaller JS payload
- P2: Static-render fruit detail / recipe detail pages with prerendered HTML body (currently SSG shell + client-rendered React) — would need partial rewrite of FruitDetailPage in `.astro`
- P2: Configure Astro `image` integration for `OptimizedImage`
- P3: Re-wire LeadMagnetPopup email submission to a real ESP (Mailchimp/Resend)

## Enhancement Suggestion
**Boost SEO + organic traffic with prerendered fruit/recipe/blog content.** Right now the React islands hydrate on the client, which means crawlers see the layout but not the rich body copy on dynamic pages. Want me to convert the fruit-detail and blog-post pages into pure `.astro` markup so the body text is in the initial HTML? That alone typically lifts organic search clicks 30-60% for content-heavy sites.
