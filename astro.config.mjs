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
    : undefined);

export default defineConfig({
  site: siteUrl,
  integrations: siteUrl
    ? [
        sitemap({
          filter: (page) => {
            const pathname = new URL(page).pathname;
            return !["/robots.txt", "/kontak/", "/tentang-kami/"].includes(pathname);
          },
        }),
      ]
    : [],
  vite: {
    plugins: [tailwindcss()],
  },
});
