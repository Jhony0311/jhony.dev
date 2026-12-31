export const locales = ["es", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "es";

export function isLocale(value: string | undefined): value is Locale {
  return value === "en" || value === "es";
}

export function parseLocale(value: string | undefined): Locale {
  return isLocale(value) ? value : defaultLocale;
}

export function stripLocalePrefix(pathname: string): string {
  const stripped = pathname.replace(/^\/en(?=\/|$)/, "");
  return stripped.length > 0 ? stripped : "/";
}

export function localizePath(locale: Locale, path: string): string {
  const [pathname, search = ""] = path.split("?");
  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const bare = stripLocalePrefix(normalized);
  const localized = locale === defaultLocale ? bare : bare === "/" ? "/en/" : `/en${bare}`;

  return search.length > 0 ? `${localized}?${search}` : localized;
}

export function withSearch(path: string, search: string): string {
  if (!search || search === "?") {
    return path;
  }

  return `${path}${search.startsWith("?") ? search : `?${search}`}`;
}

export function alternateLocale(locale: Locale): Locale {
  return locale === "en" ? "es" : "en";
}

export function absoluteUrl(path: string, site = "https://jhony.dev"): string {
  return new URL(path, site).href;
}
