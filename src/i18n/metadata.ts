import type { Metadata } from "next";
import { brand, locales, type Locale } from "./config";

// Explicit URL wins; on Vercel fall back to the project's production domain.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

/** Shared metadata for a localized page: title, description, hreflang alternates and Open Graph. */
export function pageMetadata(
  lang: Locale,
  path: string,
  description: string,
  title?: string,
): Metadata {
  const languages = Object.fromEntries(locales.map((l) => [l, `/${l}${path}`]));
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: `/${lang}${path}`, languages: { ...languages, "x-default": `/en${path}` } },
    openGraph: {
      type: "website",
      siteName: brand.name,
      locale: lang,
      url: `/${lang}${path}`,
      title: title ? `${title} | ${brand.name}` : brand.name,
      description,
    },
  };
}
