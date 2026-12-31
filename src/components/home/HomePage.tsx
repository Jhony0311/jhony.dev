import { useEffect, useState } from "react";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { GardenCard } from "../garden/GardenCard";
import { PillLink } from "../ui/PillLink";
import { gardenEntriesFor } from "../../i18n/garden-availability";
import { localizePath, type Locale } from "../../i18n/locales";
import { t } from "../../i18n/ui";

function GardenSkeleton() {
  return (
    <div className="flex flex-col gap-4">
      {[0, 1, 2].map((i) => (
        <div key={i} className="rounded-lg border border-rule-paper p-6">
          <div className="mb-4 h-5 w-[60%] animate-shimmer rounded bg-paper-hover" />
          <div className="mb-3 h-3.5 w-full animate-shimmer rounded bg-paper-hover" />
          <div className="h-3 w-[85%] animate-shimmer rounded bg-paper-hover" />
        </div>
      ))}
    </div>
  );
}

export function HomeGardenSection({ locale }: { locale: Locale }) {
  const [loading, setLoading] = useState(true);
  const previewEntries = gardenEntriesFor(locale).slice(0, 4);

  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <section id="garden-preview" className="bg-paper">
      <div className="mx-auto w-full max-w-site px-[var(--spacing-gutter)] py-20">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="mb-2 font-display text-xs font-medium uppercase tracking-widest text-label">
              {t(locale, "gardenPreviewEyebrow")}
            </p>
            <h2 className="m-0 font-display text-display-fluid font-bold tracking-[-0.03em] text-heading">
              {t(locale, "gardenPreviewTitle")}
            </h2>
          </div>

          <PillLink href={localizePath(locale, "/garden")}>
            {t(locale, "allEntries")}
            <ArrowRightIcon size={14} weight="bold" />
          </PillLink>
        </div>

        {loading ? (
          <GardenSkeleton />
        ) : previewEntries.length === 0 ? (
          <p className="m-0 font-serif text-body text-text">{t(locale, "gardenEmpty")}</p>
        ) : (
          <div className="flex flex-col gap-4">
            {previewEntries.map((entry) => (
              <GardenCard key={entry.href} entry={entry} locale={locale} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
