import type { APIRoute } from "astro";

const pages = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/jasa-landing-page/", changefreq: "weekly", priority: "0.9" },
  { path: "/jasa-pembuatan-website-smm/", changefreq: "weekly", priority: "0.9" },
  { path: "/jasa-custom-plugin-wordpress/", changefreq: "weekly", priority: "0.9" },
  { path: "/custom-web/", changefreq: "weekly", priority: "0.9" },
  { path: "/portofolio/", changefreq: "monthly", priority: "0.8" },
  { path: "/tentang-kami/", changefreq: "monthly", priority: "0.7" },
  { path: "/kontak/", changefreq: "monthly", priority: "0.7" },
];

export const GET: APIRoute = ({ site }) => {
  const baseUrl = site?.toString() ?? import.meta.env.SITE ?? "https://bangunkode.com";
  const lastmod = new Date().toISOString().split("T")[0];

  const urls = pages
    .map(
      ({ path, changefreq, priority }) => `  <url>
    <loc>${new URL(path, baseUrl).toString()}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
