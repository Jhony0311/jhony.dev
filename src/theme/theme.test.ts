import { describe, expect, it } from "vitest";
import { readStoredTheme, resolveTheme } from "./theme";

describe("resolveTheme", () => {
  it("uses an explicit stored choice", () => {
    expect(resolveTheme("dark", false)).toBe("dark");
    expect(resolveTheme("light", true)).toBe("light");
  });

  it("follows the system preference when nothing is stored", () => {
    expect(resolveTheme(null, true)).toBe("dark");
    expect(resolveTheme(null, false)).toBe("light");
    expect(resolveTheme("system", true)).toBe("dark");
  });
});

describe("readStoredTheme", () => {
  it("accepts only light or dark", () => {
    expect(readStoredTheme("dark")).toBe("dark");
    expect(readStoredTheme("light")).toBe("light");
    expect(readStoredTheme("system")).toBeNull();
    expect(readStoredTheme(null)).toBeNull();
  });
});
