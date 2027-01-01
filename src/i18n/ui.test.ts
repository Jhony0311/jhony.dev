import { describe, expect, it } from "vitest";
import { locales } from "./locales";
import { t, ui, type UiKey } from "./ui";

describe("ui catalogs", () => {
  it("keeps the same keys in English and Spanish", () => {
    expect(Object.keys(ui.es).sort()).toEqual(Object.keys(ui.en).sort());
  });

  it("interpolates values", () => {
    expect(t("en", "entriesCount", { count: 3 })).toBe("3 entries");
    expect(t("es", "copyright", { year: 2026 })).toBe("© 2026 Jonathan Ortega");
  });

  it("uses the approved garden stage labels", () => {
    expect(t("en", "stageSeedling")).toBe("Seedling");
    expect(t("en", "stageBudding")).toBe("Budding");
    expect(t("en", "stageEvergreen")).toBe("Evergreen");
    expect(t("es", "stageSeedling")).toBe("Brote");
    expect(t("es", "stageBudding")).toBe("Retoño");
    expect(t("es", "stageEvergreen")).toBe("Perenne");
  });

  it("uses the approved garden pillar labels", () => {
    expect(t("en", "pillarCode")).toBe("Code");
    expect(t("en", "pillarExperience")).toBe("Experience");
    expect(t("en", "pillarProduct")).toBe("Product");
    expect(t("es", "pillarCode")).toBe("Código");
    expect(t("es", "pillarExperience")).toBe("Experiencia");
    expect(t("es", "pillarProduct")).toBe("Producto");
  });

  it("returns a string for every key in every locale", () => {
    for (const locale of locales) {
      for (const key of Object.keys(ui.en) as UiKey[]) {
        expect(t(locale, key).length).toBeGreaterThan(0);
      }
    }
  });
});
