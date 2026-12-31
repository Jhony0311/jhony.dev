export const locales = ["en", "es"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export function isLocale(value: string | undefined): value is Locale {
  return value === "en" || value === "es";
}

export function parseLocale(value: string | undefined): Locale {
  return isLocale(value) ? value : defaultLocale;
}

export function stripLocalePrefix(pathname: string): string {
  const stripped = pathname.replace(/^\/es(?=\/|$)/, "");
  return stripped.length > 0 ? stripped : "/";
}

export function localizePath(locale: Locale, path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const bare = stripLocalePrefix(normalized);

  if (locale === defaultLocale) {
    return bare;
  }

  return bare === "/" ? "/es/" : `/es${bare}`;
}

export function alternateLocale(locale: Locale): Locale {
  return locale === "en" ? "es" : "en";
}
