import { gardenPostDetails } from "../components/garden/garden-post-data";
import { gardenEntries, type GardenEntry } from "../components/home/home-data";
import { defaultLocale, locales, type Locale } from "./locales";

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

export function gardenEntriesFor(locale: Locale): readonly GardenEntry[] {
  return gardenEntries.filter((entry) => gardenEntryHasLocale(entry, locale));
}

export function localesForPath(path: string): readonly Locale[] {
  const slug = path.split("/").filter(Boolean).at(-1) ?? "";
  const entry = gardenEntries.find((item) => slugFromHref(item.href) === slug);

  if (!entry || path === "/" || path === "/garden" || path.startsWith("/garden/")) {
    return locales;
  }

  const available = gardenEntryLocales(entry);
  return available.length > 0 ? available : [defaultLocale];
}
