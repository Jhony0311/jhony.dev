import {
  ArrowLeftIcon,
  ArrowUpRightIcon,
  LeafIcon,
  PlantIcon,
  TreeIcon,
} from "@phosphor-icons/react";
import type { GardenEntry, GardenStage, GardenType } from "../home/home-data";
import { STAGE_META, stageLabel } from "./GardenCard";
import { CodeLigatureToggle } from "./CodeLigatureToggle";
import { gardenEntryIsUntranslatedFallback } from "../../i18n/garden-availability";
import { localizePath, type Locale } from "../../i18n/locales";
import { t } from "../../i18n/ui";
import {
  type GardenCodeBlock,
  type GardenComponentBlock,
  type GardenDetailBlock,
  type GardenImageBlock,
  type GardenParagraphBlock,
  type GardenQuoteBlock,
  type GardenYoutubeBlock,
} from "./garden-post-data";

type GardenPostPageProps = {
  locale: Locale;
  entry: GardenEntry;
  tagline: string;
  blocks: readonly GardenDetailBlock[];
};

function typeLabel(locale: Locale, type: GardenType): string {
  if (type === "Essay") return t(locale, "typeEssay");
  if (type === "Note") return t(locale, "typeNote");
  return t(locale, "typeSnippet");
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

function widthClass(width: GardenDetailBlock["width"] = "narrow") {
  if (width === "bleed") {
    return "w-full";
  }

  if (width === "wide") {
    return "mx-auto w-full max-w-site px-[var(--spacing-gutter)]";
  }

  return "mx-auto w-full max-w-reading px-[var(--spacing-gutter)]";
}

function renderParagraph(block: GardenParagraphBlock) {
  return (
    <div className={widthClass(block.width)}>
      <p
        className={[
          "m-0 font-serif text-base leading-relaxed text-text",
          block.intro ? "leading-8 text-heading" : "",
        ].join(" ")}
      >
        {block.text}
      </p>
    </div>
  );
}

function renderQuote(block: GardenQuoteBlock) {
  return (
    <div className={widthClass(block.width)}>
      <blockquote className="rounded-3xl border border-rule-paper bg-paper p-6">
        <p className="m-0 font-display text-sm leading-7 text-heading">{block.text}</p>
        <footer className="mt-4 flex items-center justify-between gap-3 border-t border-rule-paper pt-3">
          <div>
            <p className="m-0 font-display text-xs font-medium uppercase tracking-wider text-label">
              {block.attribution}
            </p>
            {block.role && <p className="m-0 mt-1 font-display text-xs text-label">{block.role}</p>}
          </div>
          <ArrowUpRightIcon size={14} weight="bold" className="text-accent" />
        </footer>
      </blockquote>
    </div>
  );
}

function renderCode(block: GardenCodeBlock, locale: Locale) {
  return (
    <div className={widthClass(block.width)}>
      <section className="overflow-hidden rounded-3xl border border-rule-paper bg-paper">
        <div className="flex items-center justify-between gap-3 border-b border-rule-paper px-5 py-3">
          <p className="m-0 font-display text-xs font-medium uppercase tracking-wider text-label">
            {block.title ?? block.language}
          </p>
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-paper-hover px-2 py-1 font-display text-xs uppercase tracking-wider text-label ring-1 ring-rule-paper">
              {block.language}
            </span>
            <CodeLigatureToggle locale={locale} />
          </div>
        </div>
        <pre className="m-0 overflow-x-auto px-5 py-5 font-code text-sm leading-7 text-heading">
          <code>{block.code}</code>
        </pre>
      </section>
    </div>
  );
}

function renderImage(block: GardenImageBlock) {
  const containerClass = block.width === "bleed" ? "w-full" : widthClass(block.width);

  return (
    <div className={containerClass}>
      <figure className="m-0 overflow-hidden border-y border-rule-paper bg-paper md:rounded-none">
        <img src={block.src} alt={block.alt} className="block h-auto w-full object-cover" />
        {block.caption && (
          <figcaption className="mx-auto w-full max-w-site px-[var(--spacing-gutter)] py-4 font-display text-xs text-label">
            {block.caption}
          </figcaption>
        )}
      </figure>
    </div>
  );
}

function renderYoutube(block: GardenYoutubeBlock) {
  const containerClass = block.width === "bleed" ? "w-full" : widthClass(block.width);

  return (
    <div className={containerClass}>
      <div className="overflow-hidden border-y border-rule-paper bg-paper">
        <div className="mx-auto w-full max-w-site px-[var(--spacing-gutter)] py-8">
          {block.title && (
            <div className="mb-4 flex items-center justify-between gap-3">
              <p className="m-0 font-display text-xs font-medium uppercase tracking-wider text-label">
                {block.title}
              </p>
              <span className="rounded-full bg-paper-hover px-2 py-1 font-display text-xs uppercase tracking-wider text-label ring-1 ring-rule-paper">
                YouTube
              </span>
            </div>
          )}
          <div className="overflow-hidden rounded-3xl border border-rule-paper bg-paper">
            <div className="aspect-video">
              <iframe
                src={`https://www.youtube.com/embed/${block.videoId}`}
                title={block.title ?? "YouTube"}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
          {block.caption && (
            <p className="m-0 mt-4 max-w-reading font-serif text-sm leading-relaxed text-text">
              {block.caption}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function renderComponent(block: GardenComponentBlock) {
  return (
    <div className={widthClass(block.width)}>
      <section className="rounded-4xl border border-rule-paper bg-paper p-8">
        <p className="mb-3 font-display text-xs font-medium uppercase tracking-wider text-accent">
          {block.label}
        </p>
        <h3 className="m-0 mb-3 font-display text-2xl leading-tight tracking-tight text-heading">
          {block.title}
        </h3>
        <p className="m-0 max-w-copy font-serif text-sm leading-relaxed text-text">
          {block.description}
        </p>
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-rule-paper bg-paper p-4">
            <p className="m-0 font-display text-xs uppercase tracking-wider text-label">Slot A</p>
            <p className="m-0 mt-2 font-serif text-sm leading-relaxed text-text">
              Use this area for supporting charts, custom callouts, or live UI.
            </p>
          </div>
          <div className="rounded-2xl border border-rule-paper bg-paper p-4">
            <p className="m-0 font-display text-xs uppercase tracking-wider text-label">Slot B</p>
            <p className="m-0 mt-2 font-serif text-sm leading-relaxed text-text">
              Keep the editorial column narrow while other content opens up.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

function renderBlock(block: GardenDetailBlock, locale: Locale) {
  if (block.type === "paragraph") {
    return renderParagraph(block);
  }

  if (block.type === "quote") {
    return renderQuote(block);
  }

  if (block.type === "code") {
    return renderCode(block, locale);
  }

  if (block.type === "image") {
    return renderImage(block);
  }

  if (block.type === "youtube") {
    return renderYoutube(block);
  }

  return renderComponent(block);
}

export function GardenPostPage({ locale, entry, tagline, blocks }: GardenPostPageProps) {
  const untranslated = gardenEntryIsUntranslatedFallback(entry, locale);
  const contentLang = untranslated ? "en" : undefined;

  return (
    <article className="bg-paper">
      <section className="border-b border-rule-paper/60 bg-paper">
        <div className="mx-auto grid w-full max-w-site grid-cols-1 gap-10 px-[var(--spacing-gutter)] pt-36 pb-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,18rem)]">
          <div className="min-w-0">
            <a
              href={localizePath(locale, "/garden")}
              className="mb-6 inline-flex items-center gap-2 rounded-full bg-paper-hover px-3 py-1.5 font-display text-xs text-text ring-1 ring-rule-paper transition-all duration-200 hover:bg-paper hover:text-heading active:-translate-y-px"
            >
              <ArrowLeftIcon size={12} weight="bold" />
              {t(locale, "backToGarden")}
            </a>

            <p className="mb-4 font-display text-xs font-medium uppercase tracking-widest text-label">
              {typeLabel(locale, entry.type)}
            </p>

            <h1
              lang={contentLang}
              className="m-0 max-w-full font-display text-post-hero-fluid font-bold tracking-tighter text-heading"
            >
              {entry.title}
            </h1>

            <p
              lang={contentLang}
              className="mt-6 max-w-copy font-serif text-lg leading-8 text-text"
            >
              {tagline}
            </p>
          </div>

          <aside className="flex min-w-0 flex-col gap-4 border-t border-rule-paper pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
            <div>
              <p className="m-0 font-display text-xs font-medium uppercase tracking-wider text-label">
                {t(locale, "stageLabel")}
              </p>
              <div className="mt-2 flex items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1 font-display text-sm font-medium ${STAGE_META[entry.stage].className}`}
                >
                  {stageLabel(locale, entry.stage)}
                  <StageIcon stage={entry.stage} />
                </span>
              </div>
            </div>

            <div>
              <p className="m-0 font-display text-xs font-medium uppercase tracking-wider text-label">
                {t(locale, "lastEdited")}
              </p>
              <p className="m-0 mt-2 font-display text-sm text-heading">{entry.lastEdited}</p>
            </div>

            <div>
              <p className="m-0 font-display text-xs font-medium uppercase tracking-wider text-label">
                {t(locale, "filterTags")}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {entry.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-paper-hover px-2 py-1 font-display text-xs text-text ring-1 ring-rule-paper"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {untranslated ? (
        <div className="mx-auto mt-8 w-full max-w-[760px] px-[var(--spacing-gutter)]">
          <p className="m-0 border-l-2 border-label pl-4 font-serif text-[calc(var(--text-lead)-2px)] italic leading-[1.45] text-label">
            {t(locale, "untranslatedNotice")}
          </p>
        </div>
      ) : null}

      <section lang={contentLang} className="flex flex-col gap-12 py-12">
        {blocks.map((block, index) => (
          <div key={`${entry.href}-${index}`}>{renderBlock(block, locale)}</div>
        ))}
      </section>
    </article>
  );
}
