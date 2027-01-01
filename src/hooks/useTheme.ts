import { useSyncExternalStore } from "react";
import {
  applyResolvedTheme,
  readStoredTheme,
  resolveTheme,
  THEME_STORAGE_KEY,
  type ResolvedTheme,
} from "../theme/theme";

export type ThemeState = {
  theme: ResolvedTheme;
  isDark: boolean;
  isLight: boolean;
};

function readStoredChoice(): string | null {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    return null;
  }
}

function getPrefersDark(): boolean {
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function getResolvedTheme(): ResolvedTheme {
  const current = document.documentElement.dataset.theme;
  if (current === "dark" || current === "light") {
    return current;
  }

  return resolveTheme(readStoredChoice(), getPrefersDark());
}

function subscribe(onStoreChange: () => void): () => void {
  const media = window.matchMedia("(prefers-color-scheme: dark)");

  const onMediaChange = () => {
    if (readStoredTheme(readStoredChoice()) === null) {
      applyResolvedTheme(resolveTheme(null, media.matches));
    }
    onStoreChange();
  };

  const onStorage = (event: StorageEvent) => {
    if (event.key === THEME_STORAGE_KEY || event.key === null) {
      applyResolvedTheme(resolveTheme(readStoredChoice(), getPrefersDark()));
      onStoreChange();
    }
  };

  const observer = new MutationObserver(onStoreChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  media.addEventListener("change", onMediaChange);
  window.addEventListener("storage", onStorage);

  return () => {
    observer.disconnect();
    media.removeEventListener("change", onMediaChange);
    window.removeEventListener("storage", onStorage);
  };
}

export function useTheme(): [ThemeState, (theme: ResolvedTheme) => void] {
  const theme = useSyncExternalStore(subscribe, getResolvedTheme, () => "light" as const);

  const setTheme = (nextTheme: ResolvedTheme): void => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Ignore quota or privacy-mode failures; the document theme still updates.
    }

    applyResolvedTheme(nextTheme);
  };

  return [{ theme, isDark: theme === "dark", isLight: theme === "light" }, setTheme];
}
