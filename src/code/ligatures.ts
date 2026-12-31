export const LIGATURE_STORAGE_KEY = "code-ligatures";

export type LigaturePreference = "on" | "off";

export function readLigaturePreference(stored: string | null): LigaturePreference {
  return stored === "off" ? "off" : "on";
}

export function applyLigaturePreference(preference: LigaturePreference): void {
  document.documentElement.dataset.ligatures = preference;
}
