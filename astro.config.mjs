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
  "https://bangunkode.com";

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
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
