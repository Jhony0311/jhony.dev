export const THEME_STORAGE_KEY = "theme";

export type ResolvedTheme = "light" | "dark";

export function readStoredTheme(stored: string | null): ResolvedTheme | null {
  if (stored === "light" || stored === "dark") {
    return stored;
  }

  return null;
}

export function resolveTheme(stored: string | null, prefersDark: boolean): ResolvedTheme {
  return readStoredTheme(stored) ?? (prefersDark ? "dark" : "light");
}

export function applyResolvedTheme(theme: ResolvedTheme): void {
  document.documentElement.dataset.theme = theme;
}
