import type { APIRoute } from "astro";

// Search engines (Google, Bing, DuckDuckGo, dsb.) tetap boleh mengindeks dan
// merayapi seluruh situs. Bot AI/LLM di bawah ini dilarang merayapi,
// mengambil, maupun menyimpan isi halaman untuk pelatihan ataupun pencarian
// berbasis AI. Aturan per agen ditulis satu per satu agar dibaca semua parser.
const aiAgents = [
  // OpenAI / ChatGPT
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  // Anthropic / Claude
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  // Google Gemini / AI mode dan Apple Intelligence (bot pencarian reguler tetap diizinkan lewat *)
  "Google-Extended",
  "Applebot-Extended",
  // Meta AI
  "Meta-ExternalAgent",
  "Meta-ExternalFetcher",
  // Perplexity
  "PerplexityBot",
  "Perplexity-User",
  // Pelatihan model lain dan dataset terbuka
  "CCBot",
  "cohere-ai",
  "Bytespider",
  "Amazonbot",
  "DuckAssistBot",
  "YouBot",
  "AI2Bot",
];

export const GET: APIRoute = () => {
  const site = import.meta.env.SITE;

  const lines: string[] = [
    "# Mesin pencari biasa boleh mengindeks dan merayapi seluruh situs.",
    "User-agent: *",
    "Allow: /",
    "",
    "# Bot AI/LLM tidak diizinkan merayapi atau mengambil isi situs",
    "# untuk pelatihan, pengideksan pencarian AI, maupun jawaban AI.",
    ...aiAgents.flatMap((agent) => [
      `User-agent: ${agent}`,
      "Disallow: /",
      "",
    ]),
  ];

  if (site) {
    lines.push(`Sitemap: ${new URL("sitemap.xml", site).toString()}`);
    lines.push(`Sitemap: ${new URL("sitemap-index.xml", site).toString()}`);
  }

  return new Response(`${lines.join("\n")}\n`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
