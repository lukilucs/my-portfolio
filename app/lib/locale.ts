import { useLocation } from "react-router";

export const SUPPORTED_LOCALES = ["en", "es"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_STORAGE_KEY = "portfolio-lang";

export const SITE_URL = "https://lucasreloj.work";
export const SITE_NAME = "Lucas García";

/** Resolve the active locale from a URL pathname. Unknown paths fall back to English. */
export function localeFromPath(pathname: string): Locale {
  const segment = pathname.split("/")[1]?.toLowerCase();
  return segment === "es" ? "es" : DEFAULT_LOCALE;
}

/** The canonical, crawlable path for a locale. */
export function pathForLocale(locale: Locale): string {
  return locale === "es" ? "/es" : "/";
}

/** Absolute production URL for a given pathname. */
export function absoluteUrl(pathname: string): string {
  return new URL(pathname, SITE_URL).toString();
}

/** React hook: the active locale derived from the current location. */
export function useLocale(): Locale {
  const { pathname } = useLocation();
  return localeFromPath(pathname);
}
