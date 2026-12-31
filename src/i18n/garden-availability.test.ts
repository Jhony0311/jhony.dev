import { describe, expect, it } from "vitest";
import { gardenEntries } from "../components/home/home-data";
import {
  gardenEntriesFor,
  gardenEntryIsUntranslatedFallback,
  localesForPath,
  pageAlternates,
  pageCanonical,
} from "./garden-availability";

describe("garden availability", () => {
  it("lists English-only entries on Spanish pages", () => {
    expect(gardenEntriesFor("es")).toHaveLength(gardenEntries.length);
    expect(gardenEntriesFor("en")).toHaveLength(gardenEntries.length);
    expect(gardenEntryIsUntranslatedFallback(gardenEntries[0], "es")).toBe(true);
    expect(gardenEntryIsUntranslatedFallback(gardenEntries[0], "en")).toBe(false);
  });

  it("lists only locales that really exist for an English-only entry", () => {
    expect(localesForPath("/async-error-handling")).toEqual(["en"]);
    expect(localesForPath("/about")).toEqual(["es", "en"]);
  });

  it("points hreflang at the English URL and canonical at English until a translation exists", () => {
    expect(pageAlternates("/async-error-handling")).toEqual([
      { locale: "en", href: "https://jhony.dev/en/async-error-handling" },
    ]);
    expect(pageCanonical("/async-error-handling", "es")).toBe(
      "https://jhony.dev/en/async-error-handling",
    );
    expect(pageCanonical("/async-error-handling", "en")).toBe(
      "https://jhony.dev/en/async-error-handling",
    );
    expect(pageCanonical("/about", "es")).toBe("https://jhony.dev/about");
  });
});
