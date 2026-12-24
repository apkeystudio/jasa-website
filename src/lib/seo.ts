export const BRAND_NAME = "Bangunkode";
export const SITE_LANGUAGE = "id-ID";
export const SITE_LOCALE = "id_ID";

export const SITE_DESCRIPTION =
  "Jasa pembuatan website dan aplikasi untuk bisnis Indonesia: company profile, toko online, landing page, website custom, website SMM, dan custom plugin WordPress.";

export const SITE_EMAIL = "hai@bangunkode.com";
export const SITE_TELEPHONE = "+6282221584446";

export const KNOWS_ABOUT = [
  "Jasa pembuatan website",
  "Jasa pembuatan website custom",
  "Website company profile",
  "Website toko online",
  "Landing page",
  "Website SMM panel",
  "Website portofolio",
  "Jasa custom plugin WordPress",
  "WooCommerce",
  "Integrasi API",
];

export function absoluteUrl(path: string, site?: URL | string): string | undefined {
  if (!site) return undefined;
  return new URL(path, site).toString();
}
