import { describe, expect, it } from "vitest";
import { absoluteUrl, localizePath, parseLocale, stripLocalePrefix } from "./locales";

describe("locale paths", () => {
  it("keeps Spanish unprefixed and prefixes English", () => {
    expect(localizePath("es", "/about")).toBe("/about");
    expect(localizePath("en", "/about")).toBe("/en/about");
    expect(localizePath("en", "/")).toBe("/en/");
    expect(localizePath("es", "/en/garden")).toBe("/garden");
    expect(localizePath("en", "/garden?stage=Budding")).toBe("/en/garden?stage=Budding");
  });

  it("strips the English prefix", () => {
    expect(stripLocalePrefix("/en/garden/essay")).toBe("/garden/essay");
    expect(stripLocalePrefix("/en")).toBe("/");
    expect(stripLocalePrefix("/about")).toBe("/about");
  });

  it("falls back to Spanish for unknown locales", () => {
    expect(parseLocale("fr")).toBe("es");
    expect(parseLocale("en")).toBe("en");
  });

  it("builds canonical URLs on jhony.dev", () => {
    expect(absoluteUrl("/about")).toBe("https://jhony.dev/about");
    expect(absoluteUrl("/en/")).toBe("https://jhony.dev/en/");
  });
});
