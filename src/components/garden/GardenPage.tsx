import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  LeafIcon,
  PlantIcon,
  SlidersHorizontalIcon,
  TreeIcon,
  XIcon,
} from "@phosphor-icons/react";
import { Button, Dialog, DialogTrigger, Popover } from "react-aria-components";
import { GardenCard, stageLabel } from "./GardenCard";
import { type GardenStage, type GardenType } from "../home/home-data";
import { gardenEntriesFor } from "../../i18n/garden-availability";
import { localizePath, type Locale } from "../../i18n/locales";
import { t } from "../../i18n/ui";

const ITEMS_PER_PAGE = 6;
const ALL_FILTER = "All";
const STAGE_PARAM = "stage";
const TAGS_PARAM = "tags";
const PAGE_PARAM = "page";

type FilterOption = GardenType | GardenStage | typeof ALL_FILTER;

type GardenFilterState = {
  selectedType: FilterOption;
  selectedStage: FilterOption;
  selectedTags: string[];
  page: number;
};

type GardenPageProps = {
  locale: Locale;
  initialSelectedType?: FilterOption;
  initialSelectedStage?: FilterOption;
  initialSelectedTags?: readonly string[];
  initialPage?: number;
};

const STAGE_OPTIONS: readonly GardenStage[] = ["Seedling", "Budding", "Evergreen"];
const CATEGORY_SEGMENT_BY_TYPE: Record<GardenType, string> = {
  Essay: "essay",
  Note: "note",
  Snippet: "snippet",
};

const TYPE_BY_CATEGORY_SEGMENT: Record<string, GardenType> = {
  essay: "Essay",
  note: "Note",
  snippet: "Snippet",
};

const MATURITY_META: Record<GardenStage, { icon: typeof LeafIcon; className: string }> = {
  Seedling: { icon: LeafIcon, className: "text-stage-seedling" },
  Budding: { icon: PlantIcon, className: "text-stage-budding" },
  Evergreen: { icon: TreeIcon, className: "text-stage-evergreen" },
};

function isStage(value: string | null): value is GardenStage {
  return value !== null && STAGE_OPTIONS.includes(value as GardenStage);
}

function isGardenType(value: string): value is GardenType {
  return value === "Essay" || value === "Note" || value === "Snippet";
}

function parsePage(value: string | null): number {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : 1;
}

function parseTypeFromPathname(pathname: string): FilterOption {
  const segments = pathname.split("/").filter(Boolean);
  const gardenIndex = segments.indexOf("garden");

  if (gardenIndex === -1) {
    return ALL_FILTER;
  }

  const nextSegment = segments[gardenIndex + 1];
  const categorySegment = nextSegment === "category" ? segments[gardenIndex + 2] : nextSegment;

  if (!categorySegment) {
    return ALL_FILTER;
  }

  return TYPE_BY_CATEGORY_SEGMENT[categorySegment] ?? ALL_FILTER;
}

function parseStateFromLocation(
  pathname: string,
  search: string,
  allowedTags: readonly string[],
): GardenFilterState {
  const params = new URLSearchParams(search);

  const selectedType = parseTypeFromPathname(pathname);
  const stageParam = params.get(STAGE_PARAM);
  const selectedStage = isStage(stageParam) ? stageParam : ALL_FILTER;

  const selectedTags = (params.get(TAGS_PARAM) ?? "")
    .split(",")
    .map((tag) => tag.trim())
    .filter((tag) => tag.length > 0 && allowedTags.includes(tag));

  return {
    selectedType,
    selectedStage,
    selectedTags: Array.from(new Set(selectedTags)),
    page: parsePage(params.get(PAGE_PARAM)),
  };
}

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

function FilterGroup({
  label,
  options,
  selected,
  onSelect,
  renderOption,
}: {
  label: string;
  options: readonly string[];
  selected: string;
  onSelect: (value: string) => void;
  renderOption?: (option: string) => ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <p className="m-0 font-display text-xs font-medium uppercase tracking-wider text-label">
        {label}
      </p>

      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const isActive = option === selected;

          return (
            <button
              key={option}
              type="button"
              onClick={() => onSelect(option)}
              className={[
                "rounded-full px-3 py-1.5 font-display text-xs transition-all duration-200 active:-translate-y-px",
                isActive
                  ? "bg-heading text-paper ring-1 ring-heading/20"
                  : "bg-paper-hover text-text ring-1 ring-rule-paper hover:bg-paper-hover hover:text-heading",
              ].join(" ")}
            >
              {renderOption ? renderOption(option) : option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function TagFilterGroup({
  locale,
  allTags,
  selectedTags,
  onToggleTag,
  onClearTags,
}: {
  locale: Locale;
  allTags: readonly string[];
  selectedTags: readonly string[];
  onToggleTag: (tag: string) => void;
  onClearTags: () => void;
}) {
  const visibleTags = selectedTags.slice(0, 3);
  const hiddenTagsCount = Math.max(0, selectedTags.length - visibleTags.length);

  return (
    <div className="flex flex-col gap-2">
      <p className="m-0 font-display text-xs font-medium uppercase tracking-wider text-label">
        {t(locale, "filterTags")}
      </p>

      <div className="flex min-h-9 items-center gap-2">
        <div className="flex min-w-0 flex-wrap items-center gap-1.5">
          {selectedTags.length === 0 ? (
            <span className="rounded-full bg-paper-hover px-2 py-1 font-display text-xs text-text ring-1 ring-rule-paper">
              {t(locale, "filterAll")}
            </span>
          ) : (
            <>
              {visibleTags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 rounded-full bg-paper-hover px-2 py-1 font-display text-xs text-heading ring-1 ring-rule-paper"
                >
                  {tag}
                </span>
              ))}

              {hiddenTagsCount > 0 && (
                <span className="inline-flex items-center rounded-full bg-paper-hover px-2 py-1 font-display text-xs text-text ring-1 ring-rule-paper">
                  +{hiddenTagsCount}
                </span>
              )}
            </>
          )}
        </div>

        <DialogTrigger>
          <Button
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-paper-hover text-text ring-1 ring-rule-paper transition-all duration-200 hover:bg-paper-hover hover:text-heading active:-translate-y-px"
            aria-label={t(locale, "adjustTagFilters")}
          >
            <SlidersHorizontalIcon size={14} weight="bold" />
          </Button>

          <Popover
            placement="bottom end"
            offset={8}
            className="w-88 rounded-xl border border-rule-paper bg-paper p-3 shadow-popover"
          >
            <Dialog className="h-88 outline-none">
              <div className="mb-3 flex items-center justify-between border-b border-rule-paper pb-2">
                <p className="m-0 font-display text-xs font-medium uppercase tracking-wider text-label">
                  {t(locale, "filterTagsTitle")}
                </p>

                {selectedTags.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearTags}
                    className="inline-flex items-center gap-1 rounded-full bg-paper-hover px-2 py-1 font-display text-xs text-text ring-1 ring-rule-paper transition-all duration-200 hover:bg-paper-hover hover:text-heading active:-translate-y-px"
                  >
                    <XIcon size={10} weight="bold" />
                    {t(locale, "clearTags")}
                  </button>
                )}
              </div>

              <div className="flex h-[calc(100%-2.5rem)] flex-wrap content-start gap-1.5 overflow-y-auto pr-1">
                {allTags.map((tag) => {
                  const isSelected = selectedTags.includes(tag);

                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => onToggleTag(tag)}
                      className={[
                        "inline-flex items-center rounded-full px-2.5 py-1 font-display text-xs ring-1 transition-all duration-200 active:-translate-y-px",
                        isSelected
                          ? "bg-paper-hover text-heading ring-rule-paper"
                          : "bg-paper-hover text-text ring-rule-paper hover:bg-paper-hover hover:text-heading",
                      ].join(" ")}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </Dialog>
          </Popover>
        </DialogTrigger>
      </div>
    </div>
  );
}

function optionLabel(locale: Locale, option: string): string {
  if (option === ALL_FILTER) return t(locale, "filterAll");
  if (option === "Essay") return t(locale, "typeEssay");
  if (option === "Note") return t(locale, "typeNote");
  if (option === "Snippet") return t(locale, "typeSnippet");
  if (option === "Seedling" || option === "Budding" || option === "Evergreen") {
    return stageLabel(locale, option);
  }
  return option;
}

export function GardenPage({
  locale,
  initialSelectedType = ALL_FILTER,
  initialSelectedStage = ALL_FILTER,
  initialSelectedTags = [],
  initialPage = 1,
}: GardenPageProps) {
  const [selectedType, setSelectedType] = useState<FilterOption>(initialSelectedType);
  const [selectedStage, setSelectedStage] = useState<FilterOption>(initialSelectedStage);
  const [selectedTags, setSelectedTags] = useState<string[]>([...initialSelectedTags]);
  const [page, setPage] = useState(initialPage);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(timeout);
  }, []);

  const localeEntries = useMemo(() => gardenEntriesFor(locale), [locale]);
  const allTags = useMemo(
    () => Array.from(new Set(localeEntries.flatMap((entry) => entry.tags))).sort(),
    [localeEntries],
  );

  function selectType(value: string) {
    if (isGardenType(value) || value === ALL_FILTER) {
      setSelectedType(value);
      setPage(1);
    }
  }

  function selectStage(value: string) {
    if (isStage(value) || value === ALL_FILTER) {
      setSelectedStage(value);
      setPage(1);
    }
  }

  function toggleTag(tag: string) {
    setSelectedTags((current) => {
      if (current.includes(tag)) {
        return current.filter((item) => item !== tag);
      }

      return [...current, tag];
    });
    setPage(1);
  }

  const filteredEntries = useMemo(() => {
    return localeEntries.filter((entry) => {
      const typePass = selectedType === ALL_FILTER || entry.type === selectedType;
      const stagePass = selectedStage === ALL_FILTER || entry.stage === selectedStage;
      const tagPass =
        selectedTags.length === 0 || selectedTags.some((tag) => entry.tags.includes(tag));

      return typePass && stagePass && tagPass;
    });
  }, [localeEntries, selectedType, selectedStage, selectedTags]);

  const pageCount = Math.max(1, Math.ceil(filteredEntries.length / ITEMS_PER_PAGE));
  const clampedPage = Math.min(page, pageCount);
  const paginatedEntries = filteredEntries.slice(
    (clampedPage - 1) * ITEMS_PER_PAGE,
    clampedPage * ITEMS_PER_PAGE,
  );

  const pageNumbers = Array.from({ length: pageCount }, (_, i) => i + 1);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    if (selectedStage === ALL_FILTER) {
      params.delete(STAGE_PARAM);
    } else {
      params.set(STAGE_PARAM, selectedStage);
    }

    if (selectedTags.length === 0) {
      params.delete(TAGS_PARAM);
    } else {
      params.set(TAGS_PARAM, selectedTags.join(","));
    }

    if (clampedPage <= 1) {
      params.delete(PAGE_PARAM);
    } else {
      params.set(PAGE_PARAM, String(clampedPage));
    }

    const categoryPath = localizePath(
      locale,
      isGardenType(selectedType) ? `/garden/${CATEGORY_SEGMENT_BY_TYPE[selectedType]}` : "/garden",
    );
    const nextSearch = params.toString();
    const nextUrl = `${categoryPath}${nextSearch ? `?${nextSearch}` : ""}`;
    window.history.replaceState(null, "", nextUrl);
  }, [locale, selectedType, selectedStage, selectedTags, clampedPage]);

  useEffect(() => {
    const onPopState = () => {
      const state = parseStateFromLocation(
        window.location.pathname,
        window.location.search,
        allTags,
      );
      setSelectedType(state.selectedType);
      setSelectedStage(state.selectedStage);
      setSelectedTags(state.selectedTags);
      setPage(state.page);
    };

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [allTags]);

  return (
    <div className="mx-auto w-full max-w-site px-[var(--spacing-gutter)] py-14">
      <div className="mb-8 grid grid-cols-1 gap-6 border-b border-rule-paper pb-8 md:grid-cols-3">
        <FilterGroup
          label={t(locale, "filterCategory")}
          options={[ALL_FILTER, "Essay", "Note", "Snippet"]}
          selected={selectedType}
          onSelect={selectType}
          renderOption={(option) => optionLabel(locale, option)}
        />

        <FilterGroup
          label={t(locale, "filterMaturity")}
          options={[ALL_FILTER, "Seedling", "Budding", "Evergreen"]}
          selected={selectedStage}
          onSelect={selectStage}
          renderOption={(option) => {
            if (option === ALL_FILTER) {
              return optionLabel(locale, option);
            }

            const stage = option as GardenStage;
            const { icon: StageIcon, className } = MATURITY_META[stage];

            return (
              <span className="inline-flex items-center gap-1.5">
                <span>{optionLabel(locale, option)}</span>
                <StageIcon size={12} weight="fill" className={className} />
              </span>
            );
          }}
        />

        <TagFilterGroup
          locale={locale}
          allTags={allTags}
          selectedTags={selectedTags}
          onToggleTag={toggleTag}
          onClearTags={() => {
            setSelectedTags([]);
            setPage(1);
          }}
        />
      </div>

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="m-0 font-display text-xs text-label">
          {filteredEntries.length === 1
            ? t(locale, "entryCount", { count: filteredEntries.length })
            : t(locale, "entriesCount", { count: filteredEntries.length })}
        </p>

        {(selectedType !== ALL_FILTER ||
          selectedStage !== ALL_FILTER ||
          selectedTags.length > 0) && (
          <button
            type="button"
            onClick={() => {
              setSelectedType(ALL_FILTER);
              setSelectedStage(ALL_FILTER);
              setSelectedTags([]);
              setPage(1);
            }}
            className="rounded-full bg-paper-hover px-3 py-1.5 font-display text-xs text-text ring-1 ring-rule-paper transition-all duration-200 hover:bg-paper-hover hover:text-heading active:-translate-y-px"
          >
            {t(locale, "resetFilters")}
          </button>
        )}
      </div>

      {loading ? (
        <GardenSkeleton />
      ) : paginatedEntries.length === 0 ? (
        <div className="rounded-lg border border-rule-paper bg-paper p-10 text-center">
          <p className="m-0 mb-2 font-display text-sm font-medium text-heading">
            {localeEntries.length === 0 ? t(locale, "gardenEmpty") : t(locale, "noEntries")}
          </p>
          {localeEntries.length === 0 ? null : (
            <p className="m-0 font-serif text-sm font-light leading-relaxed text-text">
              {t(locale, "noEntriesHint")}
            </p>
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {paginatedEntries.map((entry) => (
            <GardenCard key={entry.href} entry={entry} locale={locale} />
          ))}
        </div>
      )}

      {pageCount > 1 && !loading && paginatedEntries.length > 0 && (
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 border-t border-rule-paper pt-6">
          <button
            type="button"
            onClick={() => setPage(Math.max(1, clampedPage - 1))}
            disabled={clampedPage === 1}
            className="inline-flex items-center gap-1 rounded-full bg-paper-hover px-3 py-1.5 font-display text-xs text-text ring-1 ring-rule-paper transition-all duration-200 hover:bg-paper-hover hover:text-heading disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ArrowLeftIcon size={12} weight="bold" />
            {t(locale, "paginationPrev")}
          </button>

          {pageNumbers.map((pageNumber) => (
            <button
              key={pageNumber}
              type="button"
              onClick={() => setPage(pageNumber)}
              className={[
                "h-8 min-w-8 rounded-full px-2 font-display text-xs ring-1 transition-all duration-200 active:-translate-y-px",
                pageNumber === clampedPage
                  ? "bg-heading text-paper ring-heading/20"
                  : "bg-paper-hover text-text ring-rule-paper hover:bg-paper-hover hover:text-heading",
              ].join(" ")}
            >
              {pageNumber}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setPage(Math.min(pageCount, clampedPage + 1))}
            disabled={clampedPage === pageCount}
            className="inline-flex items-center gap-1 rounded-full bg-paper-hover px-3 py-1.5 font-display text-xs text-text ring-1 ring-rule-paper transition-all duration-200 hover:bg-paper-hover hover:text-heading disabled:cursor-not-allowed disabled:opacity-50"
          >
            {t(locale, "paginationNext")}
            <ArrowRightIcon size={12} weight="bold" />
          </button>
        </div>
      )}
    </div>
  );
}
