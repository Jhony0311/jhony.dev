"use client";

import { useSyncExternalStore } from "react";
import {
  applyLigaturePreference,
  LIGATURE_STORAGE_KEY,
  readLigaturePreference,
  type LigaturePreference,
} from "../../code/ligatures";
import type { Locale } from "../../i18n/locales";
import { t } from "../../i18n/ui";

function subscribe(onStoreChange: () => void): () => void {
  const observer = new MutationObserver(onStoreChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-ligatures"],
  });
  return () => observer.disconnect();
}

function getPreference(): LigaturePreference {
  return readLigaturePreference(document.documentElement.dataset.ligatures ?? null);
}

export function CodeLigatureToggle({ locale }: { locale: Locale }) {
  const preference = useSyncExternalStore(subscribe, getPreference, () => "on" as const);
  const enabled = preference === "on";

  function toggle() {
    const next: LigaturePreference = enabled ? "off" : "on";
    try {
      localStorage.setItem(LIGATURE_STORAGE_KEY, next);
    } catch {
      // Keep the document preference even if storage is unavailable.
    }
    applyLigaturePreference(next);
  }

  return (
    <button
      type="button"
      aria-pressed={enabled}
      onClick={toggle}
      className="font-display text-xs font-extrabold uppercase tracking-wider text-label hover:text-heading"
    >
      {enabled ? t(locale, "ligaturesOn") : t(locale, "ligaturesOff")}
    </button>
  );
}
