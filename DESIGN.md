# Design System: Jonathan Ortega Website
**Project ID:** Jhony0311/jhony.dev
**Direction:** Option 4 · Mix (Cartel de otoño + neo-brutal stage stickers + Jonathan's hand-lettered wordmark)
**Visual baseline:** the approved page mockups listed in `mockups/README.md` (Home `mockups/home-final/`, About `mockups/about/` variant A, Garden `mockups/garden-final/`, Entry `mockups/post/` variant A2). The early "mix" study (opcion-4) is superseded and not a reference.
**Status:** Approved by Jonathan on Dec 31, 2026. Copy is provisional (site will be bilingual); page mockups for Home, About and Post detail will be added as the visual reference to follow.

> Structure note: sections 1–6 keep the six headings the repo's structural check expects (visual theme, color palette, typography, component stylings, layout, implementation rules). Sections 7–10 add page specs, dark mode & accessibility, repo files to update, and the review checklist.

---

## 1. Visual Theme & Atmosphere

jhony.dev is the poster of a product-minded engineer who works where product, design and engineering meet. The look is a warm autumn poster (deep navy fields, cream paper, chocolate text, caramel and olive accents, condensed display type set huge) with a hip hop / graffiti personality that comes from two places only: Jonathan's own hand-lettered wordmark, and small neo-brutal "stickers" for the garden stages. It should feel warm, confident and hand-made, never corporate and never like a developer terminal. Tone of voice: direct, first person. The site is bilingual (English and Spanish); tone and phrasing notes per language will be added later.

**Forbidden looks (do not produce, even as a fallback):**
- Cream background + editorial serif headlines + terracotta accent (the generic AI look). Source Serif 4 is for reading text only; headlines are always Big Shoulders Display.
- Purple or violet gradients, any gradient backgrounds, glassmorphism, glows.
- Inter (or a system sans) as the main typeface.
- Grids of cards with icons.
- "Dev terminal mono": monospace headlines, code-window chrome, dotted paper textures, pill nav bars. Space Mono appears only inside stage stickers.
- Soft drop shadows, rounded corners, emoji stage markers (🌱🌿🌳).

---

## 2. Color Palette & Roles

One palette family for the whole site, in two themes: light (the approved poster) and dark (chosen Dec 31 2026, option 3: dark with a toggle, system preference as default; see §8). Sections alternate between **navy fields** (hero, chapter headers, closing) and **cream fields** (doors, reading areas). The header is a floating tab over those fields (§4.1). Components use **semantic role tokens** (§6.1); the raw palette names below are the light values those roles point to.

| Token | Hex | Role |
|---|---|---|
| `navy` | `#16243F` | Background of hero, contact and footer. Border and text of the floating nav tab. Headings and row titles on cream. Button border and text on cream. Focus ring on cream. |
| `cream` | `#F1E6D2` | Page background of reading sections. Text on navy. Button border and text on navy. |
| `cream-hover` | `#E7D9C0` | Hover/active background of catalog rows and pillar links on cream. |
| `chocolate` | `#4A2E22` | Body text on cream. Pillar name in row meta. |
| `caramel` | `#D39A5E` | Accent on navy: "ORTEGA" line, rules under hero and contact, highlighted words, link hover on navy. Seedling sticker fill. Focus ring on navy. Never text on cream. |
| `olive` | `#55603A` | Small labels and numbers on cream (door numbers, "From the garden", pillar letters). Never on navy. |
| `sage` | `#A3AE8C` | Secondary labels on navy ("Software engineer", "Based in Panama", footer). Not used for nav links: those sit on the cream tab and are navy. Evergreen sticker fill. Never text on cream. |
| `sticker-pink` | `#F2A7C3` | **Confirmed.** The one off-palette accent. Budding sticker fill only (and the small Budding square in the stage filter, §4.9). Nowhere else. |
| `ink` | `#141414` | Sticker border, sticker hard shadow, sticker text and sticker glyph stroke. Nothing else. |

**Lines:** on cream, `--rule-cream` = chocolate at 25% (`rgb(74 46 34 / 0.25)`); strong rules on cream are solid navy 2px. On navy, `--rule-navy` = cream at 22% (`rgb(241 230 210 / 0.22)`). Lines are decorative; they do not need 3:1.

### Contrast (WCAG, computed)

| Text | Background | Ratio | Use |
|---|---|---|---|
| cream | navy | 12.51:1 | Body, headings, poster type on navy |
| caramel | navy | 6.30:1 | Accent words, "ORTEGA" |
| sage | navy | 6.62:1 | Meta labels on navy |
| navy | cream | 12.51:1 | Headings, row titles |
| chocolate | cream | 9.96:1 | Body text |
| olive | cream | 5.44:1 | Labels, numbers |
| navy | cream-hover | 11.11:1 | Row title on hover |
| chocolate | cream-hover | 8.85:1 | Meta on hover |
| olive | cream-hover | 4.83:1 | OK for labels on hover |
| ink | caramel | 7.50:1 | Seedling sticker text |
| ink | sticker-pink | 9.73:1 | Budding sticker text |
| ink | sage | 7.89:1 | Evergreen sticker text |
| cream | olive | 5.44:1 | Only if an olive fill is ever used |

**Failing pairs, never use for text:** caramel on cream (1.99), sage on cream (1.89), olive on navy (2.30), ink on olive (2.74).


### Dark palette (chosen Dec 31 2026, as mocked in `mockups/dark/`)

The cream paper becomes a warm near-black, not a blue-black, so the warmth of the poster survives and the paper still differs in hue from the navy fields. The navy fields lift slightly so they read as blue bands against the warm paper. Caramel, sage, sticker fills and ink sticker text do not change.

| Token | Hex | Role in dark |
|---|---|---|
| `paper-dark` | `#16120F` | Dark paper: doors, reading areas, entry header, floating tab background. |
| `paper-dark-hover` | `#221C18` | Hover background of catalog rows, pillar links and tab links in dark. |
| `field-dark` | `#1E2F52` | Lifted navy: hero, chapter headers (level 2), closing. |
| `cream` | `#F1E6D2` | Text and headings on dark paper and on the lifted navy. Tab border, tab text, sticker border and sticker shadow. |
| `caramel` | `#D39A5E` | Same accent as light. Also the tab shadow, the Contorno hover shadow and the focus ring on dark paper. |
| `sage` | `#A3AE8C` | Secondary labels on the lifted navy, and the labels that are olive in light (door numbers, "From the garden", pillar letters, entry meta). Evergreen sticker fill. |
| `sticker-pink` | `#F2A7C3` | Budding sticker fill, unchanged. |
| `ink` | `#141414` | Sticker text and glyph only. Not used for sticker borders or shadows in dark. |

**Semantic roles, light → dark**

| Role token | Light | Dark |
|---|---|---|
| `field` | `#16243F` navy | `#1E2F52` |
| `paper` | `#F1E6D2` cream | `#16120F` |
| `paper-hover` | `#E7D9C0` cream-hover | `#221C18` |
| `text` (body on paper) | `#4A2E22` chocolate | `#F1E6D2` |
| `heading` (headings, row titles on paper) | `#16243F` navy | `#F1E6D2` |
| `label` (small labels on paper) | `#55603A` olive | `#A3AE8C` sage |
| `on-field` | `#F1E6D2` | `#F1E6D2` |
| `accent` | `#D39A5E` | `#D39A5E` |
| `muted` (labels on field) | `#A3AE8C` | `#A3AE8C` |
| `rule-paper` | `rgb(74 46 34 / 0.25)` | `rgb(241 230 210 / 0.20)` |
| `rule-field` | `rgb(241 230 210 / 0.22)` | `rgb(241 230 210 / 0.22)` |
| `tab-bg` | `#F1E6D2` | `#16120F` |
| `tab-fg` / `tab-border` | `#16243F` | `#F1E6D2` |
| `tab-shadow` | `#4A2E22` | `#D39A5E` |
| `sticker-line` / `sticker-shadow` | `#141414` | `#F1E6D2` |
| `btn-shadow-paper` | `#4A2E22` | `#D39A5E` |
| `btn-shadow-field` | `#D39A5E` | `#D39A5E` |
| `focus-paper` | `#16243F` | `#D39A5E` |
| `focus-field` | `#D39A5E` | `#D39A5E` |

**Dark contrast (WCAG, computed)**

| Text | Background | Ratio | Use |
|---|---|---|---|
| cream | paper-dark `#16120F` | 15.07:1 | Body, headings, row titles, tab text |
| cream | field-dark `#1E2F52` | 10.73:1 | Text on lifted navy |
| sage | field-dark | 5.68:1 | Meta labels on lifted navy |
| sage | paper-dark | 7.97:1 | Labels on dark paper |
| caramel | field-dark | 5.40:1 | "ORTEGA", accent words, focus ring |
| caramel | paper-dark | 7.59:1 | Pillar arrows, focus ring on dark paper |
| ink | caramel / sticker-pink / sage | 7.50 / 9.73 / 7.89:1 | Sticker text, unchanged |

Field-dark against paper-dark is only 1.40:1 in luminance. The alternation reads by hue (blue against warm black) and by the caramel rule, not by brightness. That is accepted for this theme; do not lighten the navy further, because sage and caramel on it would drop below 4.5:1.

**Failing in dark, never use for text:** olive on paper-dark (2.69:1), chocolate on paper-dark, ink borders or shadows on dark surfaces (they disappear).

---

## 3. Typography Rules

| Role | Family | Weights | Source |
|---|---|---|---|
| Display: poster name, section titles, door titles, pillar names, row titles, buttons, nav, labels | **Big Shoulders Display** | 700, 800, 900 | Google Fonts |
| Reading: paragraphs, bios, entry body, timeline descriptions | **Source Serif 4** (optical size auto) | 400, 600 | Google Fonts |
| Sticker text only | **Space Mono** | 700 | Google Fonts |
| Code (inline and blocks) only | **JetBrains Mono** | 400, 700 | Google Fonts |

Load with `display=swap`. Fallbacks: `"Big Shoulders Display", "Arial Narrow", sans-serif`; `"Source Serif 4", Georgia, serif`; `"Space Mono", ui-monospace, monospace`; `"JetBrains Mono", ui-monospace, monospace`. Remove Inter from `Layout.astro` and `global.css`.

**Case & tracking:** Big Shoulders Display is set in UPPERCASE everywhere except the header wordmark fallback "jhony.dev" (lowercase). Display tracking `0.005em` to `0.02em`; labels and nav `0.12em`–`0.16em`. Source Serif 4 is sentence case, tracking normal.

### Type scale (fluid 390 → 1440)

| Token | 390 px | 1440 px | Value | Face / weight / line-height |
|---|---|---|---|---|
| `poster` | 88 | 300 | `clamp(5.5rem, 0.5786rem + 20.190vw, 18.75rem)` | Big Shoulders 900 / 0.84 |
| `chapter-title` | 64 | 168 | `clamp(4rem, 1.5857rem + 9.905vw, 10.5rem)` | Big Shoulders 900 / 0.84 |
| `close-title` | 64 | 96 | `clamp(4rem, 3.2571rem + 3.048vw, 6rem)` | Big Shoulders 900 / 0.85 |
| `entry-title` | 40 | 72 | `clamp(2.5rem, 1.7571rem + 3.048vw, 4.5rem)` | Big Shoulders 800 / 0.90 |
| `door-title` | 60 | 84 | `clamp(3.75rem, 3.1929rem + 2.286vw, 5.25rem)` | Big Shoulders 900 / 0.85 |
| `section` | 36 | 56 | `clamp(2.25rem, 1.7857rem + 1.905vw, 3.5rem)` | Big Shoulders 800 / 0.95 |
| `role` | 34 | 44 | `clamp(2.125rem, 1.8929rem + 0.952vw, 2.75rem)` | Big Shoulders 800 / 0.95 |
| `pillar` | 32 | 40 | `clamp(2rem, 1.8143rem + 0.762vw, 2.5rem)` | Big Shoulders 800 / 1.00 |
| `row-title` | 28 | 34 | `clamp(1.75rem, 1.6107rem + 0.571vw, 2.125rem)` | Big Shoulders 700 / 0.98 |
| `button` | 22 | 26 | `clamp(1.375rem, 1.2821rem + 0.381vw, 1.625rem)` | Big Shoulders 800 / 1.00, tracking 0.08em |
| `lead` | 18 | 22 | `clamp(1.125rem, 1.0321rem + 0.381vw, 1.375rem)` | Source Serif 4 400 / 1.45 |
| `body` | 17 | 19 | `clamp(1.0625rem, 1.0161rem + 0.190vw, 1.1875rem)` | Source Serif 4 400 / 1.60 |
| `label` | 16 | 20 | `clamp(1rem, 0.9071rem + 0.381vw, 1.25rem)` | Big Shoulders 700 / 1.20, tracking 0.14em |
| `small` | 15 | 16 | `clamp(0.9375rem, 0.9143rem + 0.095vw, 1rem)` | Source Serif 4 400 / 1.50 |
| sticker | 12 | 12 | `0.75rem` fixed | Space Mono 700, uppercase |

**Poster size rule:** `poster` is sized so "JONATHAN" spans the content width. At 390 px it must not exceed the content box (350 px); if a future fallback string is longer, reduce the size, never let it overflow or hyphenate.

---

## 4. Component Stylings

Global component rules: `border-radius: 0` on everything. No soft shadows. Hard offset shadows are allowed only on stickers, on the floating nav tab (§4.1), and as the hover shadow of Contorno buttons and nav links (§4.6, §4.1). Interactive states change color, background, border, shadow or transform only.

### 4.1 Header / nav
Chosen Dec 31 2026: **floating tab** on desktop (option 2, "Pestaña flotante") and a **hamburger** on mobile. Visual reference: `mockups/navegacion-final/index.html` (screenshots `navfinal-1440.png`, `navfinal-390-closed.png`, `navfinal-390-open.png`, `navfinal-390-open-states.png`).

- **Shape:** a cream (`#F1E6D2`) rectangle with square corners, 2px navy border, hard shadow `4px 4px 0` chocolate. No blur, no glass, no rounded pill. It floats detached from the viewport edges, over the navy hero and, once scrolled, over whatever field is underneath.
- **Sticky:** `position: fixed`. It stays visible while scrolling and does not change color, border or shadow.
- **Desktop (≥ 860px):** offset 12px from the top; left and right aligned to the page gutter (56px at 1440). Inner bar min-height 56px, padding 4px 12px 4px 18px. Left: wordmark slot (§4.2). Right: `Garden`, `About`, `Contact`, then a 1px `--rule-cream` divider, then the four social icons. `Contact` is an anchor to the contact close (`#contacto`), not a separate page.
- **Wordmark in the tab:** the §4.2 lettering slot. Fallback confirmed by Jonathan on Dec 31 2026: `jhony.dev`, lowercase, Big Shoulders 800, **navy** (on the cream tab), 24px desktop / 20px mobile, links to `/`. The navigation mockups show `JONATHAN ORTEGA` there; ignore that string and use them only for size, position and color.
- **Links (desktop):** Big Shoulders 700, 20px, uppercase, tracking 0.14em, navy (12.5:1). Min height 44px, padding 6px 12px 3px, 2px transparent border at rest so hover does not shift layout. Gap 6px.
  - **Current page:** 2px navy border, no shadow, same drawing as the Contorno button at rest. `aria-current="page"`.
  - **Hover:** 2px navy border, background `cream-hover` `#E7D9C0`, hard shadow `4px 4px 0` chocolate.
  - **Pressed:** border and background stay, shadow collapses, the link moves 2px down-right.
  - **Focus-visible:** 3px navy outline, 4px offset.
- **Social icons (desktop and mobile panel):** X (Twitter), LinkedIn, GitHub, Bluesky. Ghost style, not Contorno: four permanent frames would weigh more than the three links. Glyphs are Tabler outline icons (§4.11): `brand-x`, `brand-linkedin`, `brand-github`, `brand-bluesky`, stroke `currentColor`, stroke-width 2, navy on the cream tab. Desktop glyph 20px; mobile panel glyph 22px. Each icon is a 44×44px link with an `aria-label`: `X (Twitter)`, `LinkedIn`, `GitHub`, `Bluesky`. External links open in a new tab with `rel="noopener noreferrer"`.
  - Rest: no border.
  - Hover: 2px navy border + `cream-hover` background.
  - Pressed: same border and background, moves 2px down-right, no shadow.
  - Focus-visible: 3px navy outline, 3px offset.
  - Desktop order, left to right: X, LinkedIn, GitHub, Bluesky. Gap 4px. The divider before the group is decorative.
- **Language switcher (approved by Jonathan, Jan 1 2027, exactly as mocked in `mockups/home-final/`):** text `ES / EN`, Big Shoulders 700, uppercase, tracking 0.14em, in the tab text color (navy on the light tab, cream on the dark tab). The current locale is a `<span>`, not a link, with a 2px underline in the current text color. The other locale is a link at 62% opacity. The slash between them is at 50% opacity. Gap between the three parts: 6px. Min-height 44px.
  - **Desktop (≥ 860px):** at the end of the tab, after the theme toggle. 18px. Margin-left 6px, with a 1px left divider (`--rule-cream`; in dark, cream at 20%) and padding 6px 8px 3px 14px. The theme toggle is therefore no longer the last item in the desktop tab.
  - **390, closed and open:** in the bar, between the wordmark and the `Menú` / `Cerrar` button. 16px. No divider, padding 6px 8px 3px 0, margin-right 4px, pushed to the right (`margin-left: auto`). It stays in that bar position when the menu is open and is **not** repeated inside the open panel.
  - **Links:** each locale link carries `lang` and `hreflang` of its target (`lang="en" hreflang="en"` on `EN` from a Spanish page; `lang="es" hreflang="es"` on `ES` from an English page). The link keeps the current path and its query parameters, changing only the locale prefix: Spanish is the root, English is under `/en/`.
  - Accessible name of the link: the target language ("English" / "Español"). It is part of the tab, so on mobile it stays inside the open-menu focus trap.

- **Hero clearance:** the hero reserves space under the tab so the first line is not covered. Desktop: tab top 12px + tab height about 60px + 20px gap, so content starts about 92px from the top of the page. Mobile closed: tab top 10px + tab height about 56px + gap, content starts about 84px from the top.

#### Mobile menu (< 860px)
- **Closed:** the same floating tab, inset 10px from the top and 12px from the sides, min-height 52px. Wordmark left, language switcher (`ES / EN`), menu button right. The three links and the socials are not shown in the closed bar.
- **Menu button:** Contorno button (§4.6) with the text label `Menu`, not a three-line icon. Big Shoulders 800, 16px, uppercase, tracking 0.08em, 2px navy border, min 44px tall. Hover, pressed and focus follow §4.6 on cream. When the panel is open the same button reads `Close`. No line-to-X animation: the word is the state.
- **Open:** a dropdown panel attached to the bottom of the tab, same width, same 2px navy side and bottom borders, same hard shadow. Not a full-screen sheet and not a side panel, so the floating tab stays the object. The panel is cream. Inside: `Garden`, `About`, `Contact` stacked vertically, then the four social icons in one horizontal row under a 2px navy rule.
  - Stacked links: Big Shoulders 800, 44px, uppercase, tracking 0.04em, navy, min-height 64px, full panel width, left aligned. Current, hover, pressed and focus match the desktop links.
  - Social row: ghost icons, 48×48px, gap 8px, left aligned.
- **Overlay:** the panel covers the hero. No blur and no dimming scrim. The navy field stays visible in the 12px margins beside the tab and below the panel.
- **Scroll lock:** while open, `body` does not scroll (`overflow: hidden`). Closing restores the scroll position.
- **Close:** the `Close` button, `Escape`, and activating a link. Focus returns to the menu button.
- **Semantics:** the button has `aria-expanded` (`false` closed, `true` open) and `aria-controls` pointing at the panel id. The panel is a `nav` labelled "Principal" (or the same nav moves into the panel). While open, focus is trapped inside the tab and panel (wordmark, Close, links, socials).
- **Motion:** panel opens in 120ms with `--ease-snap` (opacity and a 4px downward settle). Under `prefers-reduced-motion: reduce`, it appears with no transition and no movement.

### 4.2 Lettering slot (wordmark and hero mark)
Jonathan will provide his own hand-lettered graffiti wordmark. Until then the slot shows a typographic fallback. **Never imitate graffiti with a font, SVG imitation, outline, skew or texture.**

| Slot | Fallback (no asset yet) | With Jonathan's asset |
|---|---|---|
| Header (floating tab, §4.1) | Text `jhony.dev` (confirmed), Big Shoulders 800, 24px desktop / 20px mobile, lowercase, navy on the cream tab, links to `/`. | SVG/PNG of the lettering, height 46px desktop / 38px mobile, links to `/`, `alt`/`aria-label` "jhony.dev, home". |
| Home hero (Cartel clásico, §4.12 level 1) | Two stacked lines: `JONATHAN` in cream, `ORTEGA` in caramel, right-aligned, Big Shoulders 900, `poster` size, line-height 0.84 so the lines never overlap. The `h1` of the page. | The lettering artwork replaces only the two name lines, in the same right-weighted block, full content width, max height ~420px desktop / ~220px mobile, `alt` "Jonathan Ortega". The meta line above (`SOFTWARE ENGINEER` / `BASED IN PANAMA`), the 3px caramel rule and the `PRODUCT × DESIGN × ENGINEERING` line stay. Do not add a second visible name line. Keep a visually hidden `h1` "Jonathan Ortega" if the image is the only name. The lettering is never used in level 2 or level 3 headers. |

- The dashed placeholder box from the mockup is a review device only. It must not ship.
- Asset requirements: transparent background, single color (cream or caramel) or full color approved by Jonathan, SVG preferred. Store in `src/assets/`.

### 4.3 Stage sticker
Final sticker = the current neo-brutal sticker (variant A, with pink) plus a Tabler outline glyph before the label. Reference: `mockups/stickers-final/` (`stickers-final-1440.png`, `stickers-final-390.png`, close-up `stickers-final-zoom.png`).

- **Look:** inline-flex label, `align-items: center`, `gap: 6px`. Glyph first, then the stage name. Space Mono 700, 12px, uppercase, letter-spacing 0.02em, line-height 1, ink text. Padding `3px 9px 3px 7px`. Border 2.5px solid ink. Hard shadow `3px 3px 0 #141414`. Radius 0.
- **Colors and rest rotation:** Seedling = caramel `#D39A5E`, `-5deg`. Budding = sticker-pink `#F2A7C3`, `+4deg`. Evergreen = sage `#A3AE8C`, `-3deg`. Text and glyph stroke are ink on every fill (ink on caramel 7.50:1, ink on pink 9.73:1, ink on sage 7.89:1).
- **Glyph:** Tabler outline, 16×16px, before the label, optically centered on the label. `stroke: currentColor` (ink, because the sticker text is ink), `stroke-width: 2`, round caps and joins, as Tabler draws them. Do not override caps to square. Decorative: `aria-hidden="true"` and `focusable="false"`. The stage is the text label, never the glyph or the color alone.
- **Labels per locale (approved by Jonathan, Jan 1 2027):** English Seedling / Budding / Evergreen; Spanish **Brote / Retoño / Perenne** (same colors, rotation and glyphs; Seedling↔Brote, Budding↔Retoño, Evergreen↔Perenne). Stage filters and the growth note use the same words per locale. Internal values stay `seedling` / `budding` / `evergreen`.
- **Names:** Seedling = `seedling`. Budding = `plant` (the sprout in a pot; at 16px the pot is what separates it from `seedling`). Evergreen = `tree`. Compared at 16px: `plant-2` reads as a tulip, `trees` is two trees and gets muddy, `leaf` is a leaf rather than a grown tree. Keep `plant` and `tree`.
- **Source:** `https://unpkg.com/@tabler/icons@latest/icons/outline/<name>.svg` (Tabler Icons 3.65, MIT). Use the outline file as published. Do not redraw it and do not paste a custom path.
- **Stroke at 16px:** keep Tabler's `stroke-width="2"`. It is 2 units in the 24 viewBox, so it renders at about 1.33px at 16px. `1.75` renders thinner and reads worse at this size. Do not force a 2px rendered stroke with `vector-effect`.
- **States:** when the parent row or link is hovered or focused, the whole sticker (glyph included) rotates to `0deg` over 150ms `cubic-bezier(0.2, 0, 0, 1)`. The sticker itself is not a separate link. On the navy entry header the sticker keeps its rest rotation; there is no row hover there.
- **Reduced motion:** stickers stay at their resting rotation and do not straighten.
- In catalog rows (§4.5) the sticker leads the row on the left at 1440. On 390 px it sits above the title, left aligned, never overlapping it.
- Same sticker on cream and on navy. The fill, ink border and ink shadow do not change with the surface.

### 4.4 Pillar link (Código · Experiencia · Producto / Code · Experience · Product)
- **Look:** a full-width row, not a card. Grid `52px | 1fr | auto`: letter `A`/`B`/`C` in Big Shoulders 700, olive; pillar name in Big Shoulders 800, `pillar` size, uppercase, navy; arrow `→` as a text character in olive `#55603A` in light (as in the approved `mockups/filas-final/` and `mockups/home-final/`), caramel in dark, Big Shoulders 700, ~30px (not a Tabler icon; see §4.11). Top border 2px navy on the first row; each row bottom border 1px `--rule-cream`. Padding 10px 0 6px.
- **States:** hover → background `cream-hover` extending 12px past the content on both sides, name turns olive, arrow moves 4px right. Focus → focus ring around the row. Active → same as hover.
- Links (approved Dec 31 2026): `/garden/code`, `/garden/experience`, `/garden/product`. Each is a real page (pillar index), served by the existing `/garden/[category]` route with those three slugs. Visible pillar name: "Experience" (renamed from "Experience & leadership" on Dec 31 2026; it covers leadership, strategy and ways of working). **Labels per locale (approved by Jonathan, Jan 1 2027):** Spanish **Código · Experiencia · Producto**; English **Code · Experience · Product**. Only the visible labels translate, including the pillar in a row's meta footer. Route slugs stay the same in both locales: `/garden/code`, `/garden/experience`, `/garden/product`, and the English pages under `/en/garden/code`, `/en/garden/experience`, `/en/garden/product`. Garden entries stay at the root as `/[slug]`. Do not use query-string filters (`?pillar=`) for pillars.

### 4.5 Catalog row (garden entry)
Approved Dec 31 2026: the B + C mix, exactly as mocked in `mockups/filas-final/` (`filasfinal-home-vs-index-1440.png`, `filasfinal-home-vs-index-390.png`, `filasfinal-1440-dark.png`, `filasfinal-hover.png`). It keeps B's open line (rows separated by rules, the stage sticker as the leading element on the left) and C's internal order (title, then summary, then a meta footer inside the entry). No bordered box at rest.

- **Structure:** the whole row is one link. An open row, not a card: no border around the row, no shadow at rest or on hover. Grid `124px | 1fr | 32px`, column gap 20px, `align-items: start`. Padding `22px 16px 20px`, margin `0 -16px`, so the hover background extends 16px past the content on both sides. Rows are separated by 1px `--rule-cream` top borders; the last row also has a bottom border.
- **Sticker column (left, 124px):** the final stage sticker (§4.3), unchanged size: Space Mono 700 12px, glyph 16px, border 2.5px, shadow `3px 3px 0`. Left aligned in the column. It is top aligned with the title's cap height (the sticker box starts about 5px below the top of the title line box), so the sticker reads as a marker beside the title and does not outweigh it. Shorter labels leave empty space at the right of the column; the title always starts at the same x.
- **Entry stack (middle), top to bottom:**
  1. Title: Big Shoulders 700, uppercase, navy, 34px, line-height 0.95, letter-spacing 0.005em.
  2. Summary: one line, Source Serif 4 400, 18px, line-height 1.45, chocolate, max 68ch. Margin-top 8px. If an entry has no summary, the footer moves up; do not leave an empty line.
  3. Meta footer: `Pillar · Type · Edited {Mon YYYY}` (for example `CODE · NOTE · EDITED DEC 2026`), Big Shoulders 700, 16px, uppercase, tracking 0.10em, chocolate, items separated by `·` at 60% opacity, gap 8px. Margin-top 12px. "Edited" is the last edited date, month and year, not the published date.
- **Arrow column (right, 32px):** `→` as a text character, Big Shoulders 700, 30px, olive (the label color, not caramel, which fails contrast on cream). Hidden at rest; it is decorative.
- **States:**
  - Hover: background `cream-hover` (`#E7D9C0`), title underlined (2px, underline offset 5px), arrow fades in and slides from -6px to 0. The sticker straightens to `0deg` (§4.3). No lift and no hard shadow: the hard shadow from the rejected boxed variant turns the open row into a loose card and fights the rules.
  - Focus-visible: 3px navy outline, inset (`outline-offset: -3px`), around the whole row. The sticker straightens and the arrow appears, as on hover. The title is not underlined on focus.
  - Active: same as hover. Touch targets are the full row, well above 44px.
- **Home Garden door (compact density):** the same row, narrower column, three most recent entries, under the "From the garden" label. Grid `112px | 1fr`, column gap 14px, no arrow column. Padding `16px 10px 15px`, margin `0 -10px`. Sticker top aligned with the title cap height (about 3px down). Title 26px, line-height 0.98. **No summary.** Meta footer shows the pillar only (`CODE`), 15px, margin-top 7px; type and edited date are hidden. Hover and focus as above, minus the arrow. Then the Contorno button `VISIT THE GARDEN →`.
- **/garden and /garden/[category] (full density):** full content width, under the pillar navigation (§4.4) and the filters (§4.9). Full stack: title 34px, summary, full meta footer `Pillar · Type · Edited {Mon YYYY}`, arrow column. On a pillar page the list is the same row, filtered to that pillar. Pagination under the list: only `← Más recientes` / `Anteriores →` (English `← Newer` / `Older →`), no page numbers (§7.3).
- **390px:** the sticker column is dropped. The sticker moves above the title, left aligned, with 12px under it (10px in the Home door), so the title keeps the full width. The stack stays title → summary → meta footer. Index: padding `16px 8px 16px`, margin `0 -8px`; title 28px; summary 16px, margin-top 6px; footer 15px, margin-top 10px; no arrow. Home door: padding `14px 8px`; title 24px; pillar only; no summary.
- **Dark (§4.13):** paper `#16120F`, hover background `paper-hover` `#221C18`. Title cream, summary and meta footer cream, rules cream at 20%. Arrow sage. Focus outline 3px caramel, inset. Stickers keep their fills, with cream border and cream shadow (§4.3). Layout, sizes and densities do not change.

### 4.6 Buttons and links
- **Button (one component for links and actions, variant "Contorno", approved Dec 31 2026):** the same style for "More about me →", "Send email", "Copy email", etc. Links carry a trailing arrow; actions don't. The arrow is the text character `→` (external links in prose may use `↗`), set in the button's type, not a Tabler icon (§4.11). Never a filled/solid button anywhere on the site.
  - **Shape & type:** transparent fill, 2px solid border in `currentColor`, radius 0. Label Big Shoulders Display 800, `button` size, uppercase, tracking 0.08em. Padding 9px 18px 5px. Min touch target 44px tall.
  - **On cream:** border and text `navy` (12.5:1). No shadow at rest.
  - **On navy:** border and text `cream` (12.5:1). No shadow at rest.
  - **Hover:** hard offset shadow appears, `4px 4px 0` with no blur: `chocolate` on cream, `caramel` on navy. Background goes to `cream-hover` (#E7D9C0) on cream, cream at 8% opacity on navy. Link arrow moves 3px to the right. (Caramel is not used as the shadow on cream: 1.99:1, nearly invisible.)
  - **Active/pressed:** shadow collapses to 0 and the button translates 2px down-right, so it reads as pressed into the page.
  - **Focus-visible:** 3px outline, 4px offset, `navy` on cream, `caramel` on navy.
  - **Disabled:** dashed border, no shadow, no hover. Text and border chocolate at 55% (#958171) on cream, cream at 55% (#8E8F90) on navy. Use `aria-disabled` or `disabled`.
  - **Motion:** 120ms `cubic-bezier(.2,0,0,1)` on transform, box-shadow, background-color, color and border-color. Under `prefers-reduced-motion`: no transition and no transform (the shadow still appears on hover).
  - Visual reference: `mockups/botones/index.html`, variant B.
- **Text link in prose:** chocolate text (on cream) or cream text (on navy), underlined with 1.5px underline, offset 3px; underline color olive on cream, caramel on navy. Hover → navy text on cream, caramel text on navy.
- **Contact links:** see §4.7. The email is a Contorno button.
- Focus → focus ring on all.

### 4.7 Closing: contact + footer (variant A, "Cierre compacto navy")
Jonathan chose footer variant A on Dec 31 2026 because the previous contact block was too big. **§4.7 and §4.8 are merged here:** one navy component closes every page, with the contact content and the footer line together. Reference: `mockups/footer/`, variant A. Measured height of the whole closing, from the top of the navy band to the bottom of the page: **289px at 1440, 360px at 390**. On the Spanish page the same block measures **~386px at 390** (`mockups/home-final/home-390.png`), because the Spanish sentence wraps onto more lines. The layout does not change; only the height follows the copy.

- **Field:** navy, full width, directly after the last cream content.
- **Main row (1440):** three columns, `auto 1fr auto`, gap 48px, vertically centered. Padding-top 64px, padding-bottom 48px before the footer line.
  1. `LET'S TALK.` on one line, Big Shoulders 900, uppercase, `close-title` (64px at 390 → 96px at 1440), line-height 0.85. `LET'S` cream, `TALK.` caramel. It is an `h2`.
  2. Sentence, Source Serif 4, `lead` size (18 → 22px), cream, max-width 30ch: "I'm open to new roles and to invitations to speak at talks and events." Together with the heading this keeps the copy "Let's talk. I'm open to new roles and to invitations to speak at talks and events."
  3. Contorno button (§4.6, on navy): `HI@JHONY.DEV →`, cream border and text, arrow is the text character. `href="mailto:hi@jhony.dev"`.
- **Footer line:** 1px `--rule-navy` top rule, padding 14px 0 22px. Three parts on one row, `space-between`, vertically centered: left `JONATHAN ORTEGA · PANAMA`, center the four social icons, right `JHONY.DEV`. Big Shoulders 700, 17px, uppercase, tracking 0.14em, sage.
- **Social icons:** the same ghost style as the nav tab (§4.1): Tabler outline `brand-x`, `brand-linkedin`, `brand-github`, `brand-bluesky`, stroke 2, `currentColor`, glyph 20px, each a 44×44px link, cream on navy, no border at rest. `aria-label`: `X (Twitter)`, `LinkedIn`, `GitHub`, `Bluesky`. Same destinations as the nav. LinkedIn `https://www.linkedin.com/in/jmoj/`, GitHub `https://github.com/Jhony0311`. External links open in a new tab with `rel="noopener noreferrer"`.
- **390:** one column, left aligned, gap 18px. Padding-top 44px, padding-bottom 32px. `LET'S TALK.` stays on one line at 64px. Sentence full width, `lead` 18px. Button below the sentence, aligned left, `button` size 22px. Footer line: `JONATHAN ORTEGA · PANAMA` left and `JHONY.DEV` right on the first line, the four social icons on a second line below, left aligned (offset -12px so the first glyph lines up with the text). Footer text 15px.
- **States:** button states as §4.6 on navy (hover shadow caramel, focus ring caramel). Social icons: hover shows the 2px cream outline used by ghost icons; focus-visible caramel ring.
- The old poster-size `LET'S / TALK.`, the 3px caramel rule and the list `HI@JHONY.DEV →` / `LINKEDIN ↗` / `GITHUB ↗` are retired.

### 4.8 Footer
Merged into §4.7. There is no separate footer block under the contact close.

### 4.9 Filters (garden index)
- **Secondary filters (type, stage):** square toggle buttons, Big Shoulders 700, 18px, uppercase, tracking 0.10em, 2px navy border, transparent fill, chocolate text. Selected → navy fill, cream text, `aria-pressed="true"`. Hover → cream-hover background.
- **Stage filter square:** each stage button shows a 12×12px square before its name, gap 8px, fill of that stage (Seedling caramel, Budding sticker-pink, Evergreen sage), border 2px ink. When the button is selected (navy fill), the square border becomes cream so the edge stays visible on navy. The square is `aria-hidden`; the button text is the stage name. Do not put the rotated sticker, its shadow or its glyph inside the filter button.
- **Tertiary tags:** plain text links in Source Serif 4 600, 16px, chocolate, prefixed with `#`, separated by spaces; selected tag underlined 2px navy. No pills.

### 4.10 Tags / meta chips
Do not use filled chips except stage stickers. Type and pillar are plain uppercase Big Shoulders text.

### 4.11 Icons
Jonathan chose **Tabler Icons** (https://tabler.io/icons, MIT) as the one icon library for the whole project. Outline style only.

**Build**
- React islands: `@tabler/icons-react`. Example: `<IconSeedling size={16} stroke={2} aria-hidden />`. Color comes from `currentColor`.
- `.astro`: inline the outline SVG from `@tabler/icons/icons/outline/<name>.svg`. Do not add an SVG import plugin. Keep `viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="2"`, `stroke-linecap="round"`, `stroke-linejoin="round"`. The empty bounding path (`stroke="none"`) may be dropped.
- One stroke: `2`. Do not switch to `1.75`.

**Every icon used**

| Use | Tabler name | Size | Where |
|---|---|---|---|
| Seedling glyph | `seedling` | 16px | Stage sticker, §4.3 |
| Budding glyph | `plant` | 16px | Stage sticker, §4.3 |
| Evergreen glyph | `tree` | 16px | Stage sticker, §4.3 |
| X | `brand-x` | 20px desktop, 22px mobile panel | Nav tab and mobile menu panel, §4.1 |
| LinkedIn | `brand-linkedin` | 20px desktop, 22px mobile panel | Nav tab and mobile menu panel, §4.1 |
| GitHub | `brand-github` | 20px desktop, 22px mobile panel | Nav tab and mobile menu panel, §4.1 |
| Bluesky | `brand-bluesky` | 20px desktop, 22px mobile panel | Nav tab and mobile menu panel, §4.1 |

`arrow-right`, `arrow-left` and `arrow-up-right` are not used. Arrows that belong to copy stay typography: `→` on Contorno link buttons and pillar rows, `↗` if an external link is marked in prose, `←` / `→` in pagination (`← Newer`, `Older →`). They are set in Big Shoulders with the surrounding text, so they move and underline with it. Mixing Tabler arrows into those labels would add a second arrow style.

The mobile menu stays the Contorno text button `Menu` / `Close`. Do not replace it with `menu-2` or an X icon.

**Accessibility**
- Decorative icons (stage glyphs, and any icon next to a visible text label) are `aria-hidden="true"` and `focusable="false"`.
- Icon-only links, the four socials, have an `aria-label` on the link: `X (Twitter)`, `LinkedIn`, `GitHub`, `Bluesky`. The svg inside stays `aria-hidden="true"`.


---

### 4.12 Page header family
Jonathan chose hero A, **Cartel clásico**, for the home. Other pages do not repeat that full poster: they use the same DNA (floating tab, navy field, sage meta, caramel rule, Big Shoulders) at a quieter scale. Three levels, all sitting under the floating tab (§4.1). Reference: `mockups/cabeceras/`.

| Level | Pages | Field | Title | Height of the header block (1440 / 390) |
|---|---|---|---|---|
| 1 · Cartel clásico | Home only | Navy | `JONATHAN` / `ORTEGA`, `poster` 300 / 88px | ~818 / ~544px |
| 2 · Chapter header | About, Garden index | Navy | Page name, `chapter-title` 168 / 64px | 600 / ~440–451px |
| 3 · Reading header | Garden entry | Cream | Entry title, `entry-title` 72 / 40px | ~427 / ~319px, including the start of the body |

**Level 1 · Home.** Full spec in §7.1.

**Level 2 · Chapter header (navy).**
- **Height.** Jonathan asked for this header to be a bit taller, about 600px. Measured from the top of the page, including the space the floating tab occupies (the tab is absolutely positioned over the navy field), the block is **600px at 1440** for both About and Garden, and **~440px (Garden) to ~451px (About) at 390**. The difference at 390 is the intro length. Use `min-height: var(--size-chapter-min-height)` = `clamp(27.5rem, 23.7857rem + 15.2381vw, 37.5rem)` (440px at 390 → 600px at 1440). The extra height is breathing room, not a larger title: the title stays `chapter-title` (168px at 1440, 64px at 390). If About ships without an intro, the min-height still holds the block at this height.
- Padding-top `clamp(7.25rem, 6.5071rem + 3.048vw, 9.25rem)` (116px at 390, 148px at 1440); this includes the tab clearance. Padding-bottom `clamp(4.5rem, 4.2446rem + 1.048vw, 5.1875rem)` (72px at 390, 83px at 1440). On About, whose intro is shorter or absent, the leftover space stays below the intro.
- Space under the eyebrow, before the title: `clamp(0.375rem, 0.1429rem + 0.952vw, 1rem)` (6 → 16px).
- Optional eyebrow, sage, `label` size, tracking 0.16em, with a 1px `--rule-navy` top rule and 12px padding above the text. Garden: `DIGITAL GARDEN`. About: `JONATHAN ORTEGA` (do not repeat `ABOUT`, which is the title).
- Title: the page name (`ABOUT`, `GARDEN`), Big Shoulders 900, uppercase, cream, left aligned, `chapter-title` = `clamp(4rem, 1.5857rem + 9.905vw, 10.5rem)` (64px at 390, 168px at 1440), line-height 0.84. Always smaller than the home name (88 / 300px), including at 390.
- 3px caramel rule under the title, full content width. Space above the rule `clamp(1.375rem, 0.9107rem + 1.905vw, 2.25rem)` (22 → 36px); space below it, before the intro, `clamp(1.625rem, 1.1607rem + 1.905vw, 2.5rem)` (26 → 40px).
- Intro: Source Serif 4, `lead` size, cream, max 52ch. Garden intro is fixed (§7.3). About intro is TBD: in review mockups only, a dashed sage box in Space Mono marks the place. That placeholder must not ship; until Jonathan writes the intro, level 2 on About ends after the caramel rule.
- Entrance: same as the home hero (below).
- Next block is cream and starts immediately.

**Level 3 · Reading header (cream).**
- The page is cream from the top, including behind the floating tab. No navy band, no caramel rule.
- Padding-top clears the tab; bottom padding 28px desktop / 22px mobile, then the body continues on the same cream.
- Meta line, olive, Big Shoulders 700, 18px desktop / 16px mobile, tracking 0.14em, 1px `--rule-cream` top rule: pillar link left, `EDITED {MON D, YYYY}` right.
- Title: Big Shoulders 800, uppercase, navy, `entry-title` (40 → 72px), line-height 0.90, max 18ch.
- Under the title, 18px below: type (`ESSAY`, `NOTE`, `SNIPPET`) in Big Shoulders 700, `label`, olive, then the stage sticker (§4.3, final Tabler version).
- Body starts right after, Source Serif 4, `lead`, chocolate. No extra hero spacing.
- Entrance: the title may use the same rise; nothing else moves.

**Entrance motion (levels 1 and 2, and the level 3 title).** `rise`: from `opacity: 0; translateY(14px)` to rest, 520ms, `cubic-bezier(0.2, 0, 0, 1)`, once on load. Under `prefers-reduced-motion: reduce`, no animation and the content is visible from the start (never left at opacity 0).


### 4.13 Dark theme and theme toggle
Chosen Dec 31 2026: dark mode with a toggle, system preference as the default. Palette in §2, implementation in §6.3. Reference: `mockups/dark/` (`dark-1440-home.png`, `dark-1440-entrada.png`, `dark-390-home.png`, `dark-compare.png`, `dark-menu.png`). Layout, type sizes and spacing do not change between themes; only colors do, through the semantic tokens.

**Per component in dark**
- **Floating tab (§4.1):** background `tab-bg` `#16120F`, 2px `tab-border` cream, hard shadow `4px 4px 0` caramel. Wordmark, links, current-page outline, `Menu` / `Close` button and social icons are cream. Hover background `paper-hover` `#221C18`. Focus ring caramel. A cream tab was rejected: it would glow as a light island on the dark hero.
- **Mobile menu panel:** same dark tab surface, cream borders and text. Social row and toggle as below.
- **Links in prose:** cream text, underline caramel on both dark paper and lifted navy. Hover → caramel text.
- **Contorno button (§4.6):** on dark paper and on lifted navy, border and text cream, no shadow at rest. Hover: hard shadow `4px 4px 0` caramel, background cream at 8%. Focus ring caramel. Disabled: cream at 55%.
- **Ghost socials:** cream glyph, no border at rest; hover 2px cream border + `paper-hover` background on the tab; focus ring caramel.
- **Stage stickers (§4.3):** fills unchanged (caramel, sticker-pink, sage), ink text and glyph unchanged. Border 2.5px cream and hard shadow `3px 3px 0` cream, because ink borders and shadows disappear on dark. Rotation unchanged.
- **Pillar links and catalog rows (§4.4, §4.5):** title and pillar name cream, letters and labels sage, rules `rule-paper` (cream at 20%). Hover background `paper-hover`. Pillar arrows caramel; the catalog row arrow is sage, and the row focus outline is caramel, inset (§4.5).
- **Header family (§4.12):** levels 1 and 2 use `field` `#1E2F52`, cream titles, caramel "ORTEGA" and caramel rule, sage meta. Level 3 reading header and body use `paper` `#16120F`, cream title, sage meta and type, cream body text.
- **Closing (§4.7):** `field` `#1E2F52`, same layout. Cream text, caramel "TALK.", Contorno email button in cream, sage footer line, cream ghost socials.
- **Filters (§4.9):** buttons have a 2px cream border and cream text on dark paper. Selected → cream fill, `#16120F` text. Stage squares keep their fills with a cream border; on a selected button the square border becomes `#16120F`. Tertiary tags cream, selected underline cream.
- **Doors:** `paper` background, cream titles, sage numbers, cream body, Contorno button as above.

**Theme toggle**
- **Control:** a ghost icon button, same drawing as the ghost socials: 44×44px, no border at rest, 2px border + hover background on hover, 3px focus-visible outline (navy on the light tab, cream/caramel on the dark tab), 3px offset.
- **Icon:** Tabler outline, stroke 2, `currentColor`. Show `sun` while dark is active (activates light) and `moon` while light is active (activates dark). Both names exist in Tabler 3.65.
- **Desktop (≥ 860px):** after the four social icons, gap 4px, no divider, and before the language switcher (§4.1), which is the last item in the tab.
- **Mobile (< 860px):** not in the closed bar. In the open panel, at the right end of the social row, under the 2px rule. It is inside the focus trap.
- **Accessible name:** `aria-label="Switch to dark theme"` when light is active, `"Switch to light theme"` when dark is active. Do not also use `aria-pressed`; the changing label already states the action. It is a `<button type="button">`.
- **Behavior:** click stores the explicit choice (`light` or `dark`) in `localStorage` and applies it. Until the user chooses, the theme follows `prefers-color-scheme` and keeps following system changes.

---

## 5. Layout Principles

- **Container:** max width `82.5rem` (1320px), centered. Inline gutter `clamp(1.25rem, 0.4143rem + 3.429vw, 3.5rem)` (20px at 390, 56px at 1440).
- **Reading measure:** entry body max `760px` (`--measure-text`, §7.4); intros and bios max `48ch` inside a door.
- **Full-bleed fields:** navy and cream backgrounds span the viewport; content stays inside the container.
- **Two equal doors:** on ≥ 860px the About and Garden doors are two equal columns separated by a 1px `--rule-cream` vertical line. Below 860px they stack, About first, separated by a horizontal 1px rule.
- **Breakpoints:** `sm` 640px, `md` 860px (doors and hero columns switch), `lg` 1440px (design reference). Review widths: 1440 and 390.
- **Vertical rhythm:** hero padding 56px 0 64px desktop, 28px 0 40px mobile. Doors, as in the approved Home mockup (`mockups/home-final/`, `mockups/filas-final/`): padding 56px 56px 64px desktop, 36px 20px 40px mobile. Closing (§4.7) top padding 64px desktop, 44px mobile.
- **Spacing scale:** 4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64, 80, 96 px.
- **Radius:** 0 everywhere.
- **Borders:** 1px rules, 2px strong rules, 2.5px sticker border, 3px caramel accent rules, 3px focus ring.
- **Motion:** hover color/background 150ms `ease`; sticker rotation and arrow shift 150ms `cubic-bezier(0.2, 0, 0, 1)`. No entrance animations, no scroll-triggered motion, no parallax.

---

## 6. Implementation & Tailwind Consistency Rules

### 6.1 Tailwind 4 tokens (`src/styles/global.css`)

```css
@import "tailwindcss";

@theme {
  /* Colors */
  --color-navy: #16243F;
  --color-cream: #F1E6D2;
  --color-cream-hover: #E7D9C0;
  --color-chocolate: #4A2E22;
  --color-caramel: #D39A5E;
  --color-olive: #55603A;
  --color-sage: #A3AE8C;
  --color-sticker-pink: #F2A7C3;
  --color-ink: #141414;
  --color-rule-cream: rgb(74 46 34 / 0.25);
  --color-rule-navy: rgb(241 230 210 / 0.22);

  /* Semantic roles (light values). Components use these, not the palette names above. Dark values in §6.3. */
  --color-field: #16243F;
  --color-paper: #F1E6D2;
  --color-paper-hover: #E7D9C0;
  --color-text: #4A2E22;
  --color-heading: #16243F;
  --color-label: #55603A;
  --color-on-field: #F1E6D2;
  --color-accent: #D39A5E;
  --color-muted: #A3AE8C;
  --color-rule-paper: rgb(74 46 34 / 0.25);
  --color-rule-field: rgb(241 230 210 / 0.22);
  --color-tab-bg: #F1E6D2;
  --color-tab-fg: #16243F;
  --color-tab-border: #16243F;
  --color-tab-shadow: #4A2E22;
  --color-sticker-line: #141414;
  --color-sticker-shadow: #141414;
  --color-btn-shadow-paper: #4A2E22;
  --color-btn-shadow-field: #D39A5E;
  --color-focus-paper: #16243F;
  --color-focus-field: #D39A5E;

  /* Fonts */
  --font-display: "Big Shoulders Display", "Arial Narrow", sans-serif;
  --font-serif: "Source Serif 4", Georgia, serif;
  --font-sticker: "Space Mono", ui-monospace, monospace;
  --font-code: "JetBrains Mono", ui-monospace, monospace;

  /* Fluid type (390 → 1440) */
  --text-poster: clamp(5.5rem, 0.5786rem + 20.190vw, 18.75rem);
  --text-poster--line-height: 0.84;
  --text-chapter-title: clamp(4rem, 1.5857rem + 9.905vw, 10.5rem);
  --text-chapter-title--line-height: 0.84;
  --text-close-title: clamp(4rem, 3.2571rem + 3.048vw, 6rem);
  --text-close-title--line-height: 0.85;
  --text-entry-title: clamp(2.5rem, 1.7571rem + 3.048vw, 4.5rem);
  --text-entry-title--line-height: 0.90;
  --text-door-title: clamp(3.75rem, 3.1929rem + 2.286vw, 5.25rem);
  --text-door-title--line-height: 0.85;
  --text-section: clamp(2.25rem, 1.7857rem + 1.905vw, 3.5rem);
  --text-section--line-height: 0.95;
  --text-role: clamp(2.125rem, 1.8929rem + 0.952vw, 2.75rem);
  --text-role--line-height: 0.95;
  --text-pillar: clamp(2rem, 1.8143rem + 0.762vw, 2.5rem);
  --text-pillar--line-height: 1;
  --text-row-title: clamp(1.75rem, 1.6107rem + 0.571vw, 2.125rem);
  --text-row-title--line-height: 0.98;
  --text-button: clamp(1.375rem, 1.2821rem + 0.381vw, 1.625rem);
  --text-button--line-height: 1;
  --text-lead: clamp(1.125rem, 1.0321rem + 0.381vw, 1.375rem);
  --text-lead--line-height: 1.45;
  --text-body: clamp(1.0625rem, 1.0161rem + 0.190vw, 1.1875rem);
  --text-body--line-height: 1.6;
  --text-label: clamp(1rem, 0.9071rem + 0.381vw, 1.25rem);
  --text-label--line-height: 1.2;
  --text-small: clamp(0.9375rem, 0.9143rem + 0.095vw, 1rem);
  --text-small--line-height: 1.5;

  /* Layout */
  --container-site: 82.5rem;
  --container-reading: 760px;
  --container-door: 48ch;
  --spacing-gutter: clamp(1.25rem, 0.4143rem + 3.429vw, 3.5rem);
  --breakpoint-md: 53.75rem; /* 860px */

  /* Shape & depth */
  --radius-*: initial;       /* removes Tailwind's default radii */
  --radius-none: 0px;
  --shadow-sticker: 3px 3px 0 var(--color-sticker-shadow);
  --shadow-tab: 4px 4px 0 var(--color-tab-shadow);
  --shadow-hard-hover: 4px 4px 0 var(--color-btn-shadow-paper); /* on field use --color-btn-shadow-field */
  --border-sticker: 2.5px;
  --spacing-sticker-glyph: 16px;   /* glyph box; gap to label 6px */
  --spacing-tab-offset: 12px;      /* 10px below 860px */
  --spacing-tab-inset: 12px;       /* mobile side inset; desktop uses the gutter */
  --spacing-tab-clearance: 92px;
  --size-chapter-min-height: clamp(27.5rem, 23.7857rem + 15.2381vw, 37.5rem); /* level 2 header, from top of page incl. tab clearance: 440px at 390 → 600px at 1440 */   /* 84px below 860px; space reserved above hero content */

  /* Motion */
  --ease-snap: cubic-bezier(0.2, 0, 0, 1);
  --animate-rise-duration: 520ms; /* header entrance: 14px rise, see §4.12 */
  --default-transition-duration: 150ms;
}
```

Font loading in `Layout.astro`:
```html
<link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800;900&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&family=Space+Mono:wght@700&display=swap" rel="stylesheet" />
```

### 6.2 Rules
- Use semantic role utilities (`bg-paper`, `bg-field`, `text-text`, `text-heading`, `text-label`, `text-on-field`, `font-display`, `text-poster`, `shadow-sticker`). Palette utilities only for sticker fills and sticker text. No arbitrary color values in classes.
- Radius is always 0. Do not use `rounded-*` other than `rounded-none`.
- No `shadow-*` other than `shadow-sticker` (stickers), `shadow-tab` (floating nav tab) and `shadow-hard-hover` (Contorno hover and nav-link hover). All three are hard offset shadows, never blurred.
- `font-sticker` only inside the stage sticker component.
- Icons come only from Tabler outline, listed in §4.11. Stage glyphs are `seedling`, `plant` and `tree`, 16px, stroke 2, `currentColor`, `aria-hidden`. Do not substitute another set, emoji or new drawings.
- Prefer CSS for hover/focus states; no inline style objects.
- Dark mode is approved (§8). Keep the `dark` custom variant bound to `[data-theme="dark"]` (§6.3). Store the explicit choice in `localStorage`, not a cookie. Replace the old theme toggle with the ghost toggle in §4.13.
- Keep visible content sourced from Sanity where the schema allows; the pillar, type, stage and last-edited fields must exist on `post` before real entries ship.

### 6.3 Dark theme implementation

```css
@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));

:root { color-scheme: light; }

[data-theme="dark"] {
  color-scheme: dark;
  --color-field: #1E2F52;
  --color-paper: #16120F;
  --color-paper-hover: #221C18;
  --color-text: #F1E6D2;
  --color-heading: #F1E6D2;
  --color-label: #A3AE8C;
  --color-on-field: #F1E6D2;
  --color-accent: #D39A5E;
  --color-muted: #A3AE8C;
  --color-rule-paper: rgb(241 230 210 / 0.20);
  --color-rule-field: rgb(241 230 210 / 0.22);
  --color-tab-bg: #16120F;
  --color-tab-fg: #F1E6D2;
  --color-tab-border: #F1E6D2;
  --color-tab-shadow: #D39A5E;
  --color-sticker-line: #F1E6D2;
  --color-sticker-shadow: #F1E6D2;
  --color-btn-shadow-paper: #D39A5E;
  --color-btn-shadow-field: #D39A5E;
  --color-focus-paper: #D39A5E;
  --color-focus-field: #D39A5E;
}
```

- `@theme` holds the light values of the semantic roles, so utilities such as `bg-paper`, `bg-field`, `text-text`, `text-heading`, `text-label`, `border-tab-border` exist. Because the dark block redefines the same custom properties, components do not need `dark:` variants. Use `dark:` only for a difference that a token cannot express.
- Migrate existing classes from palette names to roles: `bg-cream` → `bg-paper`, `bg-navy` → `bg-field`, `text-chocolate` → `text-text`, `text-navy` on cream → `text-heading`, `text-olive` → `text-label`, `text-cream` on navy → `text-on-field`. Palette names stay available for sticker fills (`bg-caramel`, `bg-sticker-pink`, `bg-sage`) and sticker text (`text-ink`), which do not change by theme.
- `color-scheme` is set in CSS per theme, so form controls, scrollbars and the canvas follow. Add `<meta name="color-scheme" content="light dark">` in `Layout.astro`.

**No-flash script.** Inline in `<head>` of `Layout.astro`, before the stylesheet, so the first paint already has the right theme:

```html
<script is:inline>
  (function () {
    var stored = null;
    try { stored = localStorage.getItem("theme"); } catch (e) {}
    var dark = stored === "dark" || (stored !== "light" && matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  })();
</script>
```

- Storage key `theme`: `"light"` or `"dark"` only when the user pressed the toggle. No value means "follow the system".
- The toggle (§4.13) sets `data-theme`, writes `localStorage.theme`, and updates its icon and `aria-label`.
- Listen to `matchMedia("(prefers-color-scheme: dark)")` `change` and apply it only when `localStorage.theme` is not `"light"` or `"dark"`.
- On load, the toggle reads the current `data-theme` to pick `sun` or `moon`, so server HTML does not need to know the theme.
- If React islands render the toggle, keep one source of truth (`data-theme` on `<html>`) and sync with a small event or `MutationObserver`; do not keep a separate theme state.

---

## 7. Pages, Block by Block

Copy below is provisional and in English. The site will ship in English and Spanish; keep all strings ready for i18n and let layouts absorb longer Spanish text (no fixed widths tuned to English lengths). Use it as placeholder until Jonathan supplies final copy.

### 7.1 Home (`/`)

**Approved by Jonathan, Jan 1 2027, as mocked.** Reference mockup: `mockups/home-final/` (`home-1440.png`, `home-390.png`, `home-1440-dark.png`, `home-390-dark.png`, `home-390-menu-open.png`). Spanish is the primary locale.

**Block 1 · Header + hero (navy field) · level 1, Cartel clásico (§4.12)**
- Header: floating tab, §4.1 + §4.2. Sticky. Desktop shows links, social icons, the theme toggle and the `ES / EN` switcher. Mobile closed shows the wordmark, the `ES / EN` switcher and the `Menú` button.
- Meta line above the mark, with a 1px `--rule-navy` top rule: left `SOFTWARE ENGINEER`, right `BASED IN PANAMA`, `label` size, sage.
- Hero mark: §4.2. Fallback = `JONATHAN` (cream) / `ORTEGA` (caramel, right aligned), `poster` size. Jonathan's lettering, when it exists, replaces only these two lines.
- Under a 3px caramel rule, two columns (1fr / 1.2fr): left `PRODUCT × DESIGN` / `× ENGINEERING` in Big Shoulders 800, `role` size, cream (keep this line unless Jonathan says otherwise); right the hero line in Source Serif 4, `lead` size, cream, with the first sentence in 600 caramel:
  > **Software engineer working where product, design and engineering meet.** Front end by craft, full stack when needed, always thinking about where the product is going next.
- Entrance: the mark and the hero line rise 14px and fade in, 520ms, `cubic-bezier(0.2, 0, 0, 1)`. Reduced motion: no animation, visible from the start.
- **1440:** as above; hero block ~818px tall, name 300px. **390:** mark fallback at 88px; the two columns stack, `PRODUCT × DESIGN × ENGINEERING` first, then the hero line; hero block ~544px.
- Other pages use the quieter levels of §4.12, not this full poster.

**Block 2 · Two equal doors (cream field)**
- **Door 01 · About** (left). Number `01` olive + `ABOUT` `door-title`, navy. Text, Source Serif 4, `body`, chocolate:
  > I've been building for the web since 2011: campaign sites and team leadership at Mod Op, a digital wallet and its design system at Zinli, and today React work at Pinterest. Somewhere along the way I became the person who connects what product wants, what design imagines, and what engineering can ship.

  Button (§4.6) `MORE ABOUT ME →` → `/about`.
- **Door 02 · Garden** (right). Number `02` + `GARDEN`. Intro:
  > A garden, not a blog. Some of these are half-formed thoughts, some are finished essays, and most are somewhere in between.

  Then the three pillar links (§4.4): `A Código`, `B Experiencia`, `C Producto` (English: `A Code`, `B Experience`, `C Product`). Slugs stay `/garden/code`, `/garden/experience`, `/garden/product`. Then "From the garden" label (olive) with a dashed-outline `EXAMPLES` tag on the right while entries are placeholders, and three catalog rows in the compact Home density (§4.5: sticker on the left, title, pillar only; no summary, type or date):
  1. "Composed components: the design-system pattern nobody uses" — Código (Code), Brote (Seedling)
  2. "Mocks as a contract between front end and backend" — Código (Code), Retoño (Budding)
  3. "Fast iteration vs. technical debt" — Producto (Product), Brote (Seedling)

  These three are the example entries, marked with the dashed `EJEMPLOS` tag. The third entry is "Fast iteration vs. technical debt" (Producto, Brote), as mocked in `mockups/home-final/`, not the "Strategic over tactical" row shown in `mockups/filas-final/`. The About excerpt is the full paragraph above, including "Somewhere along the way…". On the Spanish Home, each English-only entry also shows the `EN` meta marker after the pillar (§7.5).
- The two doors carry equal visual weight: same heading size, same top alignment.
- **1440:** two columns. **390:** stacked, About then Garden.

**Block 3 · Closing, contact + footer (navy field):** §4.7, variant A, with copy:
> Let's talk. I'm open to new roles and to invitations to speak at talks and events.

Email button: hi@jhony.dev. Social icons in the footer line: X, LinkedIn (linkedin.com/in/jmoj), GitHub, Bluesky. The footer line is part of this block (§4.8 is merged into §4.7).

### 7.2 About (`/about`)

**Approved by Jonathan, Jan 1 2027: variant A, "Cartel editorial", exactly as mocked.** The portrait sits beside "Fuera del trabajo", as in A. Reference mockup: `mockups/about/` variant A (`about-A-1440.png`, `about-A-390.png`, `about-A-1440-dark.png`).

Spanish is the primary locale (root, `/about`); English lives under `/en/about`. Page name: **Sobre mí** / **About**. Nav current item: `Sobre mí` / `About`. The Spanish strings in the mockup are a provisional translation; keep every string ready for i18n and let layouts absorb longer text.

Order: chapter header (with intro) → Experiencia → Cómo trabajo → Fuera del trabajo (portrait beside it, lettering photos below) → closing + footer.

1. **Header + chapter header (navy), level 2 of §4.12.** Floating tab as §4.1, current page outlined. Eyebrow `JONATHAN ORTEGA`, sage, `label` size, tracking 0.16em, 1px field rule above and 12px padding. Title `SOBRE MÍ` / `ABOUT`, Big Shoulders 900, uppercase, cream, `chapter-title` (168px at 1440, 64px at 390), line-height 0.84. Then the 3px caramel rule, full content width (36px above and 40px below at 1440; 22px and 26px at 390). Block min-height **600px at 1440** and **451px at 390**, padding as §4.12.
   - **Intro: TBD, Jonathan to supply.** Review mockups only: a dashed sage box, Space Mono 700 14px, sage, padding 10px 12px 8px, max 52ch, reading "Intro pendiente · Jonathan la escribe. Este recuadro solo marca el lugar." That placeholder must not ship. Until the intro exists, the header ends after the caramel rule and the min-height still holds. When written, the intro is Source Serif 4, `lead`, cream, max 52ch (§4.12).

2. **Experiencia (cream).** Heading `EXPERIENCIA` / `EXPERIENCE`, Big Shoulders 800, uppercase, `section` (56px at 1440, 36px at 390), navy, margin-bottom 28px. Section padding 72px 0 8px at 1440, 48px 0 8px at 390. Not an HR table: each entry is a catalog-like row, newest first, divided by 1px `--rule-cream` (top rule on every row, bottom rule after the last).
   - **Row grid at 1440:** `300px | 1fr`, column gap 28px, padding 26px 0 24px.
   - **Years (left):** Big Shoulders 800, uppercase, olive `#55603A` (caramel is not allowed on cream), **84px** at 1440, line-height 0.84. The range is stacked on two lines, with the dash after the first year: `2024 —` / `HOY`.
   - **Company:** Big Shoulders 800, uppercase, navy, **48px** at 1440, line-height 0.95.
   - **Role:** Big Shoulders 700, uppercase, tracking 0.12em, chocolate, **20px**, margin-top 8px.
   - **Description:** Source Serif 4, **19px**, line-height 1.6, chocolate, max 62ch, margin-top 12px. Only text Jonathan supplies. Do not reuse the placeholder employers (Vectorly Labs, Northline Commerce) or picsum photos. Employer shown as "Pinterest" only, no BairesDev.
   - **Entries, as mocked (Spanish provisional):**
     - `2024 — hoy` · **Pinterest** — Senior Software Engineer. "Desde agosto de 2024. Sitios en React para la org MCDC."
     - `2020 — 2024` · **Zinli** — Senior Front End Engineer. "Agosto 2020 – agosto 2024. Productos web y móviles en React y React Native, y una librería de UI móvil documentada en Storybook."
     - `2013 — 2020` · **Mod Op** — multi-role, see below.
     - `2011 — 2013` · **Inicios** / **Early career** — role line `Dichter & Neira · Xeux Innovations`. "Dichter & Neira, 2012–2013. Xeux Innovations, 2011–2012."
     - `2010 — 2016` · **Universidad Latina de Panamá** — `Ingeniería en Sistemas Informáticos`. No description line.
   - **Mod Op multi-role stack:** the role line lists the three titles, `Senior Frontend Developer · Tech Lead · Technical Director`. Under it, a list (no bullets, margin-top 12px) with one line per role, Big Shoulders 700, uppercase, tracking 0.12em, 18px, padding 2px 0: a date span in olive, inline-block, min-width **210px**, then the title in chocolate. As mocked: `may 2013 – mar 2020` Senior Frontend Developer; `Dic 2015 – Ago 2020` Tech Lead; `mar 2020 – Ago 2020` Technical Director. The description follows the list.
   - **390:** one column, gap 8px, row padding 22px 0 18px. Years sit above the company, on **one line** (`2024 — HOY`), **64px**. Company **34px**, role **16px**, description **17px**. In the Mod Op stack the date goes on its own line above the title (min-width removed).

3. **Cómo trabajo (cream-hover band `#E7D9C0`).** Heading `CÓMO TRABAJO` / `HOW I WORK`, same `section` style as Experiencia. Band margin-top 56px, padding 72px 0 80px at 1440; margin-top 36px, padding 48px 0 52px at 390. **Copy TBD from Jonathan.** Review mockups only: the same dashed box, but olive text and olive dashed border on the band, "Cómo trabajo · texto pendiente de Jonathan. Este recuadro solo marca el lugar." It must not ship. No skill bars, no icon cards.

4. **Fuera del trabajo (navy field).** Heading `FUERA DEL TRABAJO` / `OFF THE CLOCK`, `section`, cream. Padding 80px 0 88px at both widths. Text Source Serif 4, `lead` (22px), line-height 1.5, cream, max 48ch, 18px between paragraphs. Copy, three paragraphs:
   > I'm a full-time dad and husband. I like to think of software engineering as the skill that lets me provide, but my full-time role is with my family.
   >
   > Most of my free time goes to anime, casual gaming and a good series. I also practice graffiti lettering, a hobby that keeps me connected to hip hop culture, which I've loved since I was a teenager.
   >
   > I'm sedentary by trade, but I really enjoy exercise: I walk and lift weights, and I try to train three times a week.

   - **Grid at 1440:** `1.35fr | 0.65fr`, gap 64px, align start. Text and the LinkedIn button on the left; **portrait slot on the right**.
   - **Portrait slot:** ratio **4:5**, full right column, **411×514px at 1440**. Review mockup: 1px dashed sage border, sage Space Mono 700 14px label "Retrato pendiente", centered. The photo comes later; the dashed box must not ship. Until the photo exists, leave the slot empty rather than filling it with a stock image.
   - **LinkedIn (Contorno, §4.6, on navy):** under the last paragraph, margin-top 28px, `LINKEDIN →`, cream 2px border and cream text, `button` size (26px at 1440, 22px at 390), min-height 44px, `https://www.linkedin.com/in/jmoj/`, new tab, `rel="noopener noreferrer"`.
   - **Lettering photos, inside the same navy block, below the grid:** label `LETTERING · FOTOS PENDIENTES` (English `LETTERING · PHOTOS PENDING`), Big Shoulders 700, uppercase, tracking 0.14em, sage, `lead` size 22px, margin 0 0 18px. Then **three photo slots** in a row: `repeat(3, 1fr)`, gap 18px, margin-top 18px, each ratio **4:3**, **431×323px at 1440**, 1px dashed sage while pending, label "Foto de lettering pendiente". These are photos of Jonathan's own graffiti lettering practice, still to come. Dashed placeholders must not ship.
   - **390:** the grid stacks, gap 28px: text, LinkedIn button, then the portrait, left aligned, **max-width 220px** (220×275px, still 4:5). The three lettering slots stack in one column, gap 12px, each ratio **16:7** (350×153px).

5. **Closing (contact + footer), §4.7 variant A.** Same navy as the personal block, so it reads as one navy close. `HABLEMOS.` / `LET'S TALK.` with the caramel period, `close-title` (96px at 1440, 64px at 390). Sentence: "I'm open to new roles and to invitations to speak at talks and events." (Spanish provisional: "Estoy abierto a nuevos roles y a invitaciones para hablar en charlas y eventos.") Contorno mailto `HI@JHONY.DEV →`. Footer line: `JONATHAN ORTEGA · PANAMÁ` / `JONATHAN ORTEGA · PANAMA`, four ghost Tabler socials, `JHONY.DEV`. Measured height 289px at 1440 and 386px at 390 in this mockup.

**Dark mode (§4.13, as mocked in `about-A-1440-dark.png`).** Same layout. Chapter header, personal block and closing use the lifted navy `#1E2F52`; cream paper becomes `#16120F`; the Cómo trabajo band becomes `#221C18`. Headings and company names on paper become cream; years and the Mod Op date spans become sage `#A3AE8C`; body text becomes cream. Row rules become cream at 20% opacity. Eyebrow, caramel rule, dashed placeholder borders, portrait and lettering slots stay sage. Tab follows the dark tab (§4.13).

**No stage stickers and no garden links on About.** If one is added later on the Spanish page, the stage names are Brote / Retoño / Perenne (Seedling / Budding / Evergreen).

### 7.3 Garden index (`/garden`)

**Approved by Jonathan, Jan 1 2027, as mocked.** Reference mockup: `mockups/garden-final/` (`garden-1440.png`, `garden-390.png`, `garden-1440-dark.png`, `garden-code-1440.png`, `garden-code-390.png`, `garden-empty.png`). Spanish is the primary locale. The Spanish strings in the mockup are a provisional translation.

1. **Header + chapter header (navy), level 2 of §4.12:** floating tab as §4.1, with `Jardín` / `Garden` as the current page, and the `ES / EN` switcher (§4.1). Eyebrow `JARDÍN DIGITAL` / `DIGITAL GARDEN`, sage. Title `JARDÍN` / `GARDEN`, Big Shoulders 900, `chapter-title` (64 → 168px), cream, then the 3px caramel rule. Block height **600px at 1440** and **440px at 390**, measured from the top of the page. Intro, `lead`, cream:
   > A garden, not a blog. Some of these are half-formed thoughts, some are finished essays, and most are somewhere in between.

   Spanish (provisional): "Un jardín, no un blog. Algunas de estas entradas son ideas a medio formar, otras son ensayos terminados, y la mayoría está en algún punto intermedio."
2. **Pillars as primary navigation (cream):** the three pillar links (§4.4), large, at the top of the cream field. Labels: `A Código`, `B Experiencia`, `C Producto` (English `A Code`, `B Experience`, `C Product`). Arrows olive in light, caramel in dark (§4.4).
3. **Secondary filters:** type and stage, §4.9. Type labels: Spanish **Todo · Ensayo · Nota · Snippet**; English **All · Essay · Note · Snippet** (`Snippet` stays English). Stage labels: Spanish **Brote · Retoño · Perenne**; English **Seedling · Budding · Evergreen**. Stage filter buttons show the 12px stage color square and keep the text. Default selection: `Todo` / `All`, no stage selected.
4. **Tertiary tags:** §4.9, smaller and below the filters. The tags in the mockup (`#design systems`, `#react`, `#tokens`, `#process`) are **example data until Jonathan defines them**. Do not treat those words as the tag list.
5. **Entry list:** catalog rows in the full density (§4.5): stage sticker on the left, then title, one-line summary and the meta footer `Pillar · Type · Edited {Mon YYYY}` (last edited, not published). Above the list, a label row: `ENTRADAS` / `ENTRIES` on the left and the dashed `EJEMPLOS` / `EXAMPLES` tag on the right while entries are examples. On the Spanish index, each English-only entry shows the `EN` marker after the pillar (§7.5). The same rows are used on `/garden/[category]`. Sorted by last edited unless Jonathan decides otherwise. Stickers use the locale stage names (§4.3).
6. **Pagination:** only two text links, `← Más recientes` / `Anteriores →` (English `← Newer` / `Older →`), Big Shoulders 700, 22px at 1440 and 18px at 390, tracking 0.08em, uppercase, space-between, margin-top 28px. No page numbers. On the first page, `← Más recientes` / `← Newer` is dimmed (opacity 0.4) and is not a link. On the last page, `Anteriores →` / `Older →` is dimmed the same way.
7. **Closing (contact + footer), §4.7.**
- **1440:** filters in one row under pillars; rows full width. **390:** filters wrap to two lines (types, then stages); in each row the sticker moves above the title (§4.5).

**Pillar page `/garden/[category]`** (same layout as the index; reference `garden-code-1440.png`, `garden-code-390.png`). Differences only:
- Chapter header title is the pillar name, `CÓDIGO` / `CODE` on `/garden/code` (and `EXPERIENCIA` / `EXPERIENCE`, `PRODUCTO` / `PRODUCT` on the other two). Same level-2 sizes and the same 600px / 440px height. Eyebrow stays `JARDÍN DIGITAL` / `DIGITAL GARDEN`.
- The intro is replaced by a short pillar description, **pending Jonathan**. In review mockups only, a dashed sage box in Space Mono marks the place ("Descripción del pilar pendiente · Jonathan la escribe. Este recuadro solo marca el lugar."). That placeholder must not ship. Until the description exists, the header ends after the caramel rule and the min-height still holds.
- In the pillar navigation, the current pillar has a **4px navy left rule** (cream in dark, via `--strong`) drawn inside the row, content shifted 16px right, and `aria-current="page"`. The other pillars stay as on the index.
- The list contains only that pillar's entries. The label above the list reads `ENTRADAS DE CÓDIGO` in the mockup. Nav still marks `Jardín` as the current page. Slugs stay `/garden/code`, `/garden/experience`, `/garden/product`.

**Empty filter state** (reference `garden-empty.png`, close-up). When the selected type, stage or tag combination has no entries, the list is replaced by a plain block, no card, no icon, no border box: 1px `--rule-cream` top and bottom rules, padding 48px 0 52px. Message "No hay entradas con estos filtros." (English "No entries match these filters."), Source Serif 4, `lead` size (22px), line-height 1.45, chocolate (cream in dark), max 48ch. Under it, margin-top 16px, the text link `QUITAR FILTROS` (English `CLEAR FILTERS`): Big Shoulders 700, 22px, uppercase, tracking 0.08em, navy (cream in dark), underlined 2px, underline offset 5px. It clears the type, stage and tag filters. The pillar navigation, filters and the `ENTRADAS` label stay visible. The mockup shows this with `Snippet` + `Perenne` selected.

### 7.4 Garden entry (`/[slug]`)

1. **Header + reading header (cream), level 3 of §4.12:** floating tab as §4.1 on the cream page, `Garden` current. Meta line, olive: pillar (link) left, `EDITED {MON D, YYYY}` right. Title in Big Shoulders 800, `entry-title`, navy. Under the title: type in Big Shoulders uppercase olive + stage sticker (§4.3). No navy band and no caramel rule, so reading starts immediately.
2. **Body (cream), variant A2 approved by Jonathan Dec 31 2026:** single centered column. Source Serif 4, `lead` size for reading (22px at 1440, 18px at 390), line-height 1.6, chocolate. Text measure is a fixed **760px** (`--measure-text: 760px`, about 80 characters per line); set it in px or in `ch` computed on the body font size, never `ch` of a 16px parent (the first mockup measured only 544px because of that). Header, meta block, footnotes, related rows and prev/next align to the same 760px. Headings inside the body in Big Shoulders 800, `section` size, navy. Links §4.6 text link. Pull quotes are text, so they stay at 760px.
   - **Non-text blocks (today: images/figures and code blocks) have a per-block width option in the CMS:** `width: "wide" | "text"`, default `"wide"`. `wide` = **1000px** (`--measure-wide: 1000px`), centered on the text column; `text` = 760px, flush with the text. Jonathan uses `text` for content that would look blown up when wide (small screenshots, short snippets). Any future non-text block type (embed, video, table) gets the same option. Image captions (approved by Jonathan, Dec 31 2026) are always centered and always contained to the 760px text measure, even when the image is `wide` (1000px); the caption box is centered under the image with `max-width: var(--measure-text)` and `text-align: center`. At 390 both values are full width within gutters.
   - Code blocks: navy field, cream text, JetBrains Mono (see Code below), radius 0, header bar with filename/language and the ligatures toggle; horizontal scroll inside the block, never widening the page.
3. **Entry footer (cream):** tags as tertiary text links; "Back to {Pillar}" link; last edited repeated.
4. **Closing (contact + footer), §4.7.**
- **1440:** 760px text column centered; `wide` blocks break out to 1000px centered. **390:** everything full width within gutters (body 18px); code blocks scroll horizontally without widening the page; the ligatures toggle wraps to a second line of the header bar, right aligned. Reference mockup: `mockups/post/` variant A2 (`post-A2-1440.png`, `post-A2-390.png`, `post-A2-1440-dark.png`, `post-code-ligatures.png`).
- **Code (approved by Jonathan, Dec 31 2026):** inline code and code blocks use JetBrains Mono (`--font-code`), never Space Mono. Code blocks support turning ligatures on and off for reader comfort: a small ghost text toggle in the block's header bar ("Ligatures: on/off", Big Shoulders 800 uppercase, same hover/pressed feedback as other ghost controls, `aria-pressed`), switching `font-variant-ligatures` between `normal` and `none` (plus `font-feature-settings: "calt" 0` when off). Default on; the choice is site-wide (applies to every block on the page) and persists in `localStorage`. Code colors come from the palette tokens, not a generic IDE theme.

---

- **Full-width hero image (approved by Jonathan, Jan 1 2027):** image blocks get a third CMS width, `width: "full" | "wide" | "text"`. `wide` (1000px) stays the default; `text` stays 760px. `full` is edge to edge of the viewport (`100vw`, no side gutters), including at 390, and is meant for a hero image between the level-3 entry header (title, meta, sticker, growth block) and the body, and for the same block used mid-content. It is a content block, not a header band: the level-3 header stays cream above it. At 1440 the image is **21:9**, which is 617px tall at a 1440px viewport, and its height is capped at **640px** (`max-height: 640px`, `object-fit: cover`) so a wider viewport does not turn it into a wall. At 390 the crop is **4:3** (293px tall), supplied as an art-directed crop from the Sanity hotspot/crop, not a center crop of the 21:9 file, so the subject and any label inside the image stay in frame. Edges: a **2px rule top and bottom** in the heading color (navy `#16243F` in light, cream `#F1E6D2` in dark), no side borders, radius 0, no shadow. The 1px figure border used on `wide` and `text` images does not apply. Vertical spacing at 1440: **36px** of cream between the bottom of the growth block and the top rule, and **36px** between the caption and the first paragraph. Mid-content, **48px** above the top rule and **48px** below the caption. At 390: about 38px from the growth block to the top rule, and 28px from the caption to the first paragraph. The caption follows the image-caption rule: always centered, `max-width: 760px` (`--measure-text`), centered under the image; at 390 it is centered and inset to the 20px gutters, not full bleed. Dark mode uses the same image with no dimming, brightness, or blend filter; the placeholder plate stays light so its own drawing remains readable. The hero directly under the header is the LCP candidate: `loading="eager"` and `fetchpriority="high"`. A `full` image used mid-content is `loading="lazy"`. Alt text is required on every image block; a decorative image is not allowed in this slot. Reference mockup: `mockups/post/hero.html` (`post-hero-1440.png`, `post-hero-390.png`, `post-hero-1440-dark.png`, `post-hero-detail.png`). The images in that mockup are flat placeholders labeled EXAMPLE PLACEHOLDER, not photographs.

### 7.5 Untranslated entries (approved by Jonathan, Dec 31 2026)

Spanish is the primary locale (root, no prefix); English lives under `/en/`. When a garden entry exists only in English, the Spanish pages still list it so the garden never looks empty:
- **Rows (§4.5):** the meta footer gets an extra `EN` item after the pillar (`Código · EN · …`; English label `Code · EN · …`), Big Shoulders 800 uppercase, olive (sage in dark), same size as the meta. Not a sticker, no border, so it never competes with the stage sticker. Its `title`/accessible text: "Disponible solo en inglés".
- **Entry page:** the Spanish URL renders the English entry with a one-line notice between the header meta block and the body, at text measure (760px): Source Serif 4 italic, `lead` size −2px, olive, left 2px olive rule, copy "Esta entrada todavía está solo en inglés." The article body gets `lang="en"`; the page chrome stays `lang="es"`. `hreflang` alternates list only locales that really exist; canonical points to the English URL until a translation exists.
- When the translation is published, the marker and notice disappear automatically.

## 8. Dark Mode, Accessibility & Don'ts

### Dark mode stance
**Dark mode with toggle, system preference as default (chosen Dec 31 2026, option 3).** The light poster stays the default when the system is light. When the system prefers dark, or the user chooses dark with the toggle, the site uses the dark palette in §2, exactly as mocked in `mockups/dark/`. The explicit choice is remembered; with no explicit choice the site follows `prefers-color-scheme`. The toggle is the ghost sun/moon button in §4.13. `color-scheme` follows the active theme (§6.3).

### Accessibility
- Text contrast ≥ 4.5:1 (≥ 3:1 for large text ≥ 24px or ≥ 18.66px bold); UI boundaries and focus indicators ≥ 3:1. Use only the pairs in §2.
- **Focus:** `:focus-visible` outline 3px solid, offset 3px: caramel on navy/chocolate fields, navy on cream fields. In dark, caramel on both dark paper and lifted navy. Never remove outlines without a replacement.
- Stage is always written as text inside the sticker. The glyph is decorative (`aria-hidden="true"`) and never replaces the label.
- Touch targets ≥ 44×44px (nav links, filter buttons, rows).
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` disables transitions; stickers stay at their resting rotation and do not straighten; arrows do not move.
- One `h1` per page; heading levels in order. Landmarks: `header`, `nav`, `main`, `footer`.
- Lettering images have text alternatives with the name.
- Set the page language per locale (`lang="en"` or `lang="es"`), with `hreflang` alternates between the two versions.

### Don'ts
- No cream + serif headline + terracotta look; no purple gradients; no Inter; no icon card grids; no mono headlines or terminal chrome.
- No fake graffiti fonts or generated lettering.
- No rounded corners, pills, soft shadows, glass or blur. The nav is a square floating tab with a hard shadow (§4.1), not a pill and not a blurred bar.
- No caramel, sage or olive text on cream; no olive text on navy.
- Dark: no pure `#000` backgrounds; no olive or chocolate text on dark paper; no ink sticker borders or shadows on dark surfaces (use cream); no cream floating tab in dark.
- No stock photos, placeholder employers, invented testimonials or CV.
- No emoji anywhere, including stages. No icon set other than Tabler outline (§4.11). No custom-drawn stage glyphs.
- Do not turn text arrows (`→`, `↗`, `←`) into Tabler icons, and do not replace the `Menu` / `Close` text button with an icon.
- Sticker-pink is only the Budding sticker fill and the Budding square in the stage filter. Do not use it as a general accent.
- No poster-size contact close. The closing is the compact navy band of §4.7 (~289px at 1440). Its footer line does carry the four ghost social icons, centered between `JONATHAN ORTEGA · PANAMA` and `JHONY.DEV`; the same icons also live in the nav tab (desktop) and the mobile menu panel (§4.1).
- No "BairesDev" next to Pinterest.

---

## 9. Repo Files That Need Updating for the New Content Strategy

- **`PRODUCT.md`:** update the positioning to "product-minded engineer working where product, design and engineering meet"; replace the employer note (About placeholders) with the real roles in §7.2; set the canonical LinkedIn to `linkedin.com/in/jmoj`; add the three pillars (Code, Experience, Product) as the garden's primary organization; record the personal section.
- **`BRIEF.md`:** the May 2025 brief frames the site as a learning journal and lists Maggie Appleton, Gwern and Lee Robinson as the moodboard, with "dark mode from day one". That dark-mode requirement now matches this document: dark mode with a toggle and system default (§8). Update the visual direction to option 4 and the content architecture to hero + two equal doors + contact close, pillars-first garden. Its bans (purple gradients, generic cards, stock images) still apply.
- **`docs/adr/0003-design-md-owns-visual-decisions.md`:** no change needed if sections 1–6 keep their headings.
- **Code to retire with the redesign:** Inter loading, dotted background texture, floating pill nav (replaced by the square floating tab in §4.1), old theme toggle (replaced by the §4.13 toggle), green/blue accents, picsum images on About.

---

## 10. Review Checklist (screenshots at 1440 and 390, full page)

- [ ] Hero shows the lettering asset or the `JONATHAN` / `ORTEGA` fallback in Big Shoulders; no dashed placeholder box; no graffiti-like font.
- [ ] "JONATHAN" fits within the gutters at 390; the two name lines do not overlap.
- [ ] No horizontal scroll at 390 (`document.documentElement.scrollWidth === 390`).
- [ ] Fonts loaded: Big Shoulders Display, Source Serif 4, Space Mono (stickers only), JetBrains Mono (code only, with ligature toggle). No Inter.
- [ ] Colors match §2 exactly; no green/blue legacy accents; no gradients.
- [ ] All corners square. Hard offset shadows only on stickers, the floating nav tab, and the hover of Contorno buttons and nav links.
- [ ] Stage stickers: correct fill per stage (Seedling caramel, Budding pink `#F2A7C3`, Evergreen sage), slight rotation, ink border and hard ink shadow, readable ink text, not covering titles at 390. Glyph before the label: Tabler `seedling` / `plant` / `tree`, 16px, stroke 2, `currentColor`, `aria-hidden`. Straightens on row hover/focus; stays rotated under reduced motion. See `mockups/stickers-final/`.
- [ ] Stage filter: 12px color square plus the stage name; selected square border cream on the navy button. Pink appears nowhere except Budding.
- [ ] Home: About and Garden doors equal width at 1440, stacked About → Garden at 390; three pillars; three example entries marked as examples while placeholders.
- [ ] Desktop nav is the cream floating tab: wordmark, Garden, About, Contact, and X, LinkedIn, GitHub, Bluesky as ghost icons with aria-labels. Current page has the 2px navy outline. Tab stays fixed on scroll.
- [ ] Mobile closed tab shows the wordmark and the Contorno `Menu` button. Open panel hangs from the tab: links stacked, social icons in a row below. `Close`, Escape, scroll lock, focus trap, `aria-expanded` and `aria-controls` work. No blur.
- [ ] Hero content is not covered by the closed tab at 1440 or 390.
- [ ] Closing (§4.7, variant A): navy band ~289px at 1440 / ~360px at 390. `LET'S TALK.` on one line, 96px at 1440 / 64px at 390, `TALK.` caramel; sentence beside it; Contorno `HI@JHONY.DEV →` mailto button. Footer line under a 1px rule: `JONATHAN ORTEGA · PANAMA`, four ghost Tabler socials, `JHONY.DEV`. At 390 the socials drop to a second line. No poster-size "LET'S / TALK." and no link list. See `mockups/footer/` variant A.
- [ ] About: real roles in order, "Pinterest" without BairesDev, no placeholder employers or stock photos.
- [ ] Keyboard: focus ring visible on every link/button, caramel on navy, navy on cream.
- [ ] Reduced motion: no transitions; stickers static.
- [ ] Contrast spot-check of labels: olive on cream, sage on navy.
- [ ] Icons are Tabler outline only (§4.11): socials `brand-x`, `brand-linkedin`, `brand-github`, `brand-bluesky`, stroke `currentColor`. Icon-only social links have `aria-label`. Text arrows stay characters. Mobile menu button stays `Menu` / `Close`.
- [ ] Header family (§4.12): home is the full Cartel clásico with the `PRODUCT × DESIGN × ENGINEERING` line; About and Garden use the navy chapter header, 600px tall at 1440 and ~440–451px at 390, measured from the top of the page including the tab clearance (title 168px at 1440, 64px at 390, smaller than the home name) with the 3px caramel rule; garden entries use the cream reading header with olive meta, navy title, type and the Tabler stage sticker. About intro placeholder does not ship. Entrance rise 14px / 520ms, none under reduced motion. See `mockups/cabeceras/`.
- [ ] Dark theme (§2, §4.13, §6.3) at 1440 and 390 on Home and a garden entry: paper `#16120F`, fields `#1E2F52`, cream text, sage labels on paper, caramel accents. Alternating fields still distinguishable. See `mockups/dark/`.
- [ ] Dark components: tab `#16120F` with cream border and caramel shadow; Contorno and ghost socials cream; stickers keep fills with cream border and cream shadow; rows, filters, headers and closing follow §4.13.
- [ ] Toggle: ghost button, `moon` in light and `sun` in dark, at the right end of the desktop tab and at the right of the social row in the open mobile panel. `aria-label` "Switch to dark theme" / "Switch to light theme". Focus ring visible. Choice persists after reload.
- [ ] No flash: with dark stored or system dark, the first paint is dark. With no stored choice, changing the system theme updates the page; with a stored choice, it does not.
