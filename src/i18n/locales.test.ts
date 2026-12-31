import { describe, expect, it } from "vitest";
import { localizePath, parseLocale, stripLocalePrefix } from "./locales";

describe("locale paths", () => {
  it("keeps English unprefixed and prefixes Spanish", () => {
    expect(localizePath("en", "/about")).toBe("/about");
    expect(localizePath("es", "/about")).toBe("/es/about");
    expect(localizePath("es", "/")).toBe("/es/");
    expect(localizePath("en", "/es/garden")).toBe("/garden");
  });

  it("strips the Spanish prefix", () => {
    expect(stripLocalePrefix("/es/garden/essay")).toBe("/garden/essay");
    expect(stripLocalePrefix("/es")).toBe("/");
    expect(stripLocalePrefix("/about")).toBe("/about");
  });

  it("falls back to English for unknown locales", () => {
    expect(parseLocale("fr")).toBe("en");
    expect(parseLocale("es")).toBe("es");
  });
});
