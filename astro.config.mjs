import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

const normalizeSiteUrl = (value) =>
  value
    ? /^https?:\/\//i.test(value)
      ? value
      : `https://${value}`
    : undefined;

const siteUrl =
  normalizeSiteUrl(process.env.PUBLIC_SITE_URL) ??
  normalizeSiteUrl(process.env.VERCEL_PROJECT_PRODUCTION_URL) ??
  (process.env.VERCEL_ENV === "production"
    ? normalizeSiteUrl(process.env.VERCEL_URL)
    : undefined) ??
  "https://www.bangunkode.com";

// Keep lastmod accurate per page (ISO 8601). Update the date when that page changes.
const lastModified = {
  "/": "2026-12-24",
  "/jasa-landing-page/": "2026-12-24",
  "/jasa-pembuatan-website-smm/": "2026-12-24",
  "/jasa-custom-plugin-wordpress/": "2026-12-24",
  "/custom-web/": "2026-12-24",
  "/portofolio/": "2026-12-24",
  "/tentang-kami/": "2026-12-24",
  "/kontak/": "2026-12-24",
};

export default defineConfig({
  site: siteUrl,
  // Keep canonical tags, sitemap URLs and internal links on one consistent form.
  trailingSlash: "always",
  integrations: [
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname;
        return !["/robots.txt"].includes(pathname);
      },
      serialize: (item) => {
        const pathname = new URL(item.url).pathname;
        return lastModified[pathname] ? { ...item, lastmod: lastModified[pathname] } : item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
