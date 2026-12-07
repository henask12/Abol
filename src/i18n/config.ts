export const locales = ["en", "am", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  en: "English",
  am: "አማርኛ",
  fr: "Français",
};

export const hasLocale = (l: string): l is Locale =>
  (locales as readonly string[]).includes(l);

/**
 * Company name and contact channels — the single place to edit them.
 * Leave a field as "" to hide it everywhere on the site.
 */
export const brand = {
  name: "Abol",
  email: "hello@abollabs.com", // needs email hosting set up on abollabs.com
  phone: "+000 000 000 000", // TODO: e.g. "+251 911 000 000"
  whatsapp: "", // digits only, with country code, e.g. "251911000000"
  telegram: "", // username without @, e.g. "abol_support"
  linkedin: "", // full company page URL
  location: "", // e.g. "Addis Ababa, Ethiopia"
};
