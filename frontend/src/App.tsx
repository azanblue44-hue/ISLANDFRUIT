// Astro file-based routing replacement for the previous Vite client-side router.
// Each route is now its own Astro page, so navigation triggers a real page load.
// This file preserves the same `Route` shape and `navigate(path)` API so existing
// React components (Header, Footer, page components) work without modification.

export type Route =
  | { page: "home" }
  | { page: "fruits" }
  | { page: "fruit-detail"; slug: string }
  | { page: "recipes" }
  | { page: "recipe-detail"; slug: string }
  | { page: "seasonal-fruits" }
  | { page: "buy-fruits" }
  | { page: "about" }
  | { page: "contact" }
  | { page: "food-ai" }
  | { page: "income-guide" }
  | { page: "health-wellness" }
  | { page: "assistant" }
  | { page: "store" }
  | { page: "checkout"; productId: string }
  | { page: "ebook"; bookId: string }
  | { page: "blog" }
  | { page: "blog-post"; slug: string }
  | { page: "fruit-match-up" }
  | { page: "compare" }
  | { page: "wishlist" }
  | { page: "quiz" }
  | { page: "quiz-results" }
  | { page: "sitemap-viewer" }
  | { page: "privacy" }
  | { page: "terms" }
  | { page: "medicinal-leaves" }
  | { page: "medicinal-leaf-detail"; slug: string }
  | { page: "not-found"; path: string };

export function parseRoute(pathname: string): Route {
  const path = pathname || "/";
  if (path === "/") return { page: "home" };
  if (path === "/fruits") return { page: "fruits" };
  if (path.startsWith("/fruits/")) return { page: "fruit-detail", slug: path.replace("/fruits/", "") };
  if (path === "/recipes") return { page: "recipes" };
  if (path.startsWith("/recipes/")) return { page: "recipe-detail", slug: path.replace("/recipes/", "") };
  if (path === "/seasonal-fruits") return { page: "seasonal-fruits" };
  if (path === "/buy-fruits") return { page: "buy-fruits" };
  if (path === "/about") return { page: "about" };
  if (path === "/contact") return { page: "contact" };
  if (path === "/food-ai") return { page: "food-ai" };
  if (path === "/income-guide") return { page: "income-guide" };
  if (path === "/health-wellness") return { page: "health-wellness" };
  if (path === "/assistant") return { page: "assistant" };
  if (path === "/store") return { page: "store" };
  if (path.startsWith("/checkout/")) return { page: "checkout", productId: path.replace("/checkout/", "") };
  if (path.startsWith("/ebook/")) return { page: "ebook", bookId: path.replace("/ebook/", "") };
  if (path === "/blog") return { page: "blog" };
  if (path.startsWith("/blog/")) return { page: "blog-post", slug: path.replace("/blog/", "") };
  if (path === "/fruit-match-up") return { page: "fruit-match-up" };
  if (path === "/compare") return { page: "compare" };
  if (path === "/wishlist") return { page: "wishlist" };
  if (path === "/quiz") return { page: "quiz" };
  if (path === "/quiz/results") return { page: "quiz-results" };
  if (path === "/sitemap-viewer") return { page: "sitemap-viewer" };
  if (path === "/privacy") return { page: "privacy" };
  if (path === "/terms") return { page: "terms" };
  if (path === "/medicinal-leaves") return { page: "medicinal-leaves" };
  if (path.startsWith("/medicinal-leaves/")) return { page: "medicinal-leaf-detail", slug: path.replace("/medicinal-leaves/", "") };
  return { page: "not-found", path };
}

/**
 * Astro multi-page navigation: trigger a real browser navigation rather than
 * the previous SPA pushState approach. This guarantees fresh rendering for
 * every Astro page (proper SEO / canonicals).
 */
export function navigate(path: string) {
  if (typeof window === "undefined") return;
  if (window.location.pathname + window.location.search === path) return;
  window.location.assign(path);
}
