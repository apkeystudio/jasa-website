import type { APIRoute } from "astro";

// Mesin pencari reguler dan bot pencarian/jawaban AI diizinkan mengindeks dan
// merayapi seluruh situs. Bot yang hanya untuk pelatihan model AI diblokir.
const aiSearchAgents = [
  // OpenAI / ChatGPT
  "OAI-SearchBot",
  "ChatGPT-User",
  // Anthropic / Claude
  "Claude-SearchBot",
  "Claude-User",
  // Google Gemini / AI mode dan Apple Intelligence
  "Google-Extended",
  "Applebot-Extended",
  // Meta AI (pengambilan saat diminta pengguna)
  "Meta-ExternalFetcher",
  // Perplexity
  "PerplexityBot",
  "Perplexity-User",
  // Search/answer engines lain
  "DuckAssistBot",
  "Amazonbot",
];

// Bot khusus pelatihan/scraping dataset AI.
const aiTrainingAgents = [
  "GPTBot",
  "ClaudeBot",
  "anthropic-ai",
  "Meta-ExternalAgent",
  "CCBot",
  "cohere-ai",
  "Bytespider",
  "AI2Bot",
  "YouBot",
];

export const GET: APIRoute = () => {
  const site = import.meta.env.SITE;

  const lines: string[] = [
    "# Mesin pencari biasa boleh mengindeks dan merayapi seluruh situs.",
    "User-agent: *",
    "Allow: /",
    "",
    "# Bot pencarian dan jawaban AI diizinkan (AEO/AI Search).",
    ...aiSearchAgents.map((agent) => `User-agent: ${agent}`),
    "Allow: /",
    "",
    "# Bot pelatihan model AI tidak diizinkan mengambil isi situs.",
    ...aiTrainingAgents.flatMap((agent) => [
      `User-agent: ${agent}`,
      "Disallow: /",
      "",
    ]),
  ];

  if (site) {
    lines.push(`Sitemap: ${new URL("sitemap-index.xml", site).toString()}`);
  }

  return new Response(`${lines.join("\n")}\n`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
