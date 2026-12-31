import { gardenPostDetails } from "../components/garden/garden-post-data";
import { gardenEntries, type GardenEntry } from "../components/home/home-data";
import { absoluteUrl, defaultLocale, localizePath, locales, type Locale } from "./locales";

function slugFromHref(href: string): string {
  return href.split("/").filter(Boolean).at(-1) ?? "";
}

export function gardenEntryLocales(entry: GardenEntry): readonly Locale[] {
  const slug = slugFromHref(entry.href);
  const available: Locale[] = [];

  // Current authored and fallback garden bodies are English only.
  if (gardenPostDetails[slug] || entry.summary.length > 0) {
    available.push("en");
  }

  return available;
}

export function gardenEntryHasLocale(entry: GardenEntry, locale: Locale): boolean {
  return gardenEntryLocales(entry).includes(locale);
}

export function gardenEntryIsUntranslatedFallback(entry: GardenEntry, locale: Locale): boolean {
  return locale === "es" && !gardenEntryHasLocale(entry, "es") && gardenEntryHasLocale(entry, "en");
}

export function gardenEntriesFor(locale: Locale): readonly GardenEntry[] {
  return gardenEntries.filter((entry) => {
    if (gardenEntryHasLocale(entry, locale)) {
      return true;
    }

    return gardenEntryIsUntranslatedFallback(entry, locale);
  });
}

function gardenEntryForPath(path: string): GardenEntry | undefined {
  if (path === "/" || path === "/garden" || path.startsWith("/garden/")) {
    return undefined;
  }

  const slug = path.split("/").filter(Boolean).at(-1) ?? "";
  return gardenEntries.find((item) => slugFromHref(item.href) === slug);
}

export function localesForPath(path: string): readonly Locale[] {
  const entry = gardenEntryForPath(path);
  if (!entry) {
    return locales;
  }

  const available = gardenEntryLocales(entry);
  return available.length > 0 ? available : [defaultLocale];
}

export function renderedLocalesForPath(path: string): readonly Locale[] {
  const entry = gardenEntryForPath(path);
  if (!entry) {
    return locales;
  }

  const rendered = new Set<Locale>(gardenEntryLocales(entry));
  if (gardenEntryIsUntranslatedFallback(entry, "es")) {
    rendered.add("es");
  }

  return locales.filter((locale) => rendered.has(locale));
}

export function canonicalLocaleForPath(path: string, pageLocale: Locale): Locale {
  const entry = gardenEntryForPath(path);
  if (!entry) {
    return pageLocale;
  }

  if (gardenEntryHasLocale(entry, pageLocale)) {
    return pageLocale;
  }

  if (gardenEntryHasLocale(entry, "en")) {
    return "en";
  }

  return pageLocale;
}

export function pageAlternates(path: string, site = "https://jhony.dev") {
  return localesForPath(path).map((locale) => ({
    locale,
    href: absoluteUrl(localizePath(locale, path), site),
  }));
}

export function pageCanonical(path: string, pageLocale: Locale, site = "https://jhony.dev") {
  return absoluteUrl(localizePath(canonicalLocaleForPath(path, pageLocale), path), site);
}
