import { ArrowUpRightIcon, LeafIcon, PlantIcon, TreeIcon } from "@phosphor-icons/react";
import type { GardenEntry, GardenStage, GardenType } from "../home/home-data";
import { gardenEntryIsUntranslatedFallback } from "../../i18n/garden-availability";
import { localizePath, type Locale } from "../../i18n/locales";
import { t } from "../../i18n/ui";

export const STAGE_META: Record<GardenStage, { className: string }> = {
  Seedling: { className: "text-stage-seedling" },
  Budding: { className: "text-stage-budding" },
  Evergreen: { className: "text-stage-evergreen" },
};

function typeLabel(locale: Locale, type: GardenType): string {
  if (type === "Essay") return t(locale, "typeEssay");
  if (type === "Note") return t(locale, "typeNote");
  return t(locale, "typeSnippet");
}

export function stageLabel(locale: Locale, stage: GardenStage): string {
  if (stage === "Seedling") return t(locale, "stageSeedling");
  if (stage === "Budding") return t(locale, "stageBudding");
  return t(locale, "stageEvergreen");
}

function StageIcon({ stage }: { stage: GardenStage }) {
  const className = STAGE_META[stage].className;

  if (stage === "Seedling") {
    return <LeafIcon size={12} weight="fill" className={className} />;
  }

  if (stage === "Budding") {
    return <PlantIcon size={12} weight="fill" className={className} />;
  }

  return <TreeIcon size={12} weight="fill" className={className} />;
}

export function GardenCard({ entry, locale }: { entry: GardenEntry; locale: Locale }) {
  const stageMeta = STAGE_META[entry.stage];

  return (
    <a
      href={localizePath(locale, entry.href)}
      className="group relative block overflow-hidden rounded-lg border border-rule-paper p-6 text-inherit no-underline transition-all duration-200 hover:border-rule-paper/60"
    >
      <div className="relative z-10 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-start md:gap-6">
          <div className="min-w-0 flex-1">
            <h3 className="m-0 mb-3 font-display text-lg font-semibold leading-snug text-heading transition-colors duration-200 group-hover:text-heading">
              {entry.title}
            </h3>

            <p className="mb-4 max-w-narrative font-serif text-sm font-normal leading-relaxed text-text">
              {entry.summary}
            </p>
          </div>

          <div className="flex min-w-0 flex-col gap-2 md:items-end md:text-right">
            <div className="flex items-center gap-2 md:justify-end">
              <span className="font-display text-xs font-medium uppercase tracking-wider text-label">
                {typeLabel(locale, entry.type)}
              </span>
              {gardenEntryIsUntranslatedFallback(entry, locale) ? (
                <>
                  <span className="font-display text-xs text-label/60" aria-hidden="true">
                    ·
                  </span>
                  <span
                    className="font-display text-xs font-extrabold uppercase tracking-wider text-label"
                    title={t(locale, "untranslatedMarker")}
                    aria-label={t(locale, "untranslatedMarker")}
                  >
                    EN
                  </span>
                </>
              ) : null}
            </div>

            <div className="flex items-center gap-2 md:justify-end">
              <span
                className={`inline-flex items-center gap-1 font-display text-xs font-medium ${stageMeta.className}`}
              >
                {stageLabel(locale, entry.stage)}
                <StageIcon stage={entry.stage} />
              </span>
            </div>

            <span className="font-display text-xs text-label">{entry.lastEdited}</span>
          </div>
        </div>

        {entry.tags.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              {entry.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-sm bg-paper-hover px-2 py-1 font-display text-xs font-normal tracking-wide text-label ring-1 ring-rule-paper"
                >
                  #{tag}
                </span>
              ))}
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-paper-hover px-3 py-1.5 font-display text-xs font-medium text-label ring-1 ring-rule-paper">
              {t(locale, "readEntry")}
              <ArrowUpRightIcon size={12} weight="bold" />
            </div>
          </div>
        )}
      </div>
    </a>
  );
}
