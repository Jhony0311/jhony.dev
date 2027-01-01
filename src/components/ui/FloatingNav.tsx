"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { MoonIcon, SunIcon } from "@phosphor-icons/react";
import { useTheme } from "../../hooks/useTheme";
import type { Locale } from "../../i18n/locales";
import { IconAction } from "./IconAction";

type NavItem = {
  readonly label: string;
  readonly href: string;
};

type FloatingNavLabels = {
  readonly wordmark: string;
  readonly switchToDark: string;
  readonly switchToLight: string;
  readonly themeLightTitle: string;
  readonly themeDarkTitle: string;
  readonly languageNav: string;
  readonly languageEnglish: string;
  readonly languageSpanish: string;
  readonly switchToEnglish: string;
  readonly switchToSpanish: string;
  readonly navPrimary: string;
};

type FloatingNavProps = {
  readonly locale: Locale;
  readonly homeHref: string;
  readonly englishHref: string;
  readonly spanishHref: string;
  readonly navigation: readonly NavItem[];
  readonly labels: FloatingNavLabels;
};

export function FloatingNav({
  locale,
  homeHref,
  englishHref,
  spanishHref,
  navigation,
  labels,
}: FloatingNavProps) {
  const [{ isDark }, setTheme] = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const search = useSyncExternalStore(
    () => () => {},
    () => window.location.search,
    () => "",
  );

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const englishSwitchHref = `${englishHref.split("?")[0]}${search}`;
  const spanishSwitchHref = `${spanishHref.split("?")[0]}${search}`;

  function toggleTheme() {
    setTheme(isDark ? "light" : "dark");
  }

  return (
    <header className="fixed top-5 left-1/2 z-100 w-[min(calc(100%-2rem),82.5rem)] -translate-x-1/2">
      <nav
        aria-label={labels.navPrimary}
        className={[
          "flex flex-wrap items-center justify-between gap-2 rounded-full px-5 py-2.5",
          scrolled ? "bg-tab-bg shadow-tab" : "bg-tab-bg ring-1 ring-rule-paper",
        ].join(" ")}
      >
        <a
          href={homeHref}
          className="font-display text-sm font-semibold tracking-[-0.02em] text-heading no-underline"
        >
          {labels.wordmark}
        </a>

        <div className="flex min-w-0 flex-wrap items-center justify-end gap-1">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1.5 font-display text-xs text-label no-underline transition-colors duration-200 hover:bg-paper-hover hover:text-heading"
            >
              {item.label}
            </a>
          ))}

          <nav aria-label={labels.languageNav} className="flex items-center gap-1">
            <a
              href={englishSwitchHref}
              hrefLang="en"
              lang="en"
              aria-label={labels.switchToEnglish}
              aria-current={locale === "en" ? "page" : undefined}
              className="rounded-full px-2 py-1.5 font-display text-xs text-label no-underline hover:bg-paper-hover hover:text-heading"
            >
              {labels.languageEnglish}
            </a>
            <a
              href={spanishSwitchHref}
              hrefLang="es"
              lang="es"
              aria-label={labels.switchToSpanish}
              aria-current={locale === "es" ? "page" : undefined}
              className="rounded-full px-2 py-1.5 font-display text-xs text-label no-underline hover:bg-paper-hover hover:text-heading"
            >
              {labels.languageSpanish}
            </a>
          </nav>

          <IconAction
            onClick={toggleTheme}
            ariaLabel={isDark ? labels.switchToLight : labels.switchToDark}
            title={isDark ? labels.themeLightTitle : labels.themeDarkTitle}
            className="ml-1 h-8 w-8 text-label hover:text-heading"
          >
            {isDark ? <SunIcon size={15} weight="bold" /> : <MoonIcon size={15} weight="bold" />}
          </IconAction>
        </div>
      </nav>
    </header>
  );
}
