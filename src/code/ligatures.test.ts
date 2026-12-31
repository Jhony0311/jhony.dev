import { describe, expect, it } from "vitest";
import { readLigaturePreference } from "./ligatures";

describe("code ligatures", () => {
  it("defaults to on and accepts only off as the stored disable", () => {
    expect(readLigaturePreference(null)).toBe("on");
    expect(readLigaturePreference("on")).toBe("on");
    expect(readLigaturePreference("off")).toBe("off");
  });
});
