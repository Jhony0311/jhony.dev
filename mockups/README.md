# Mockups · jhony.dev

Final visual references for the approved pages. Build from these files and the matching DESIGN.md section. Spanish is the primary locale.

## References

| Page | DESIGN.md | Reference files |
|---|---|---|
| Home (`/`) | §7.1 | `home-final/home-1440.png`, `home-final/home-390.png`, `home-final/home-1440-dark.png`, `home-final/home-390-dark.png`, `home-final/home-390-menu-open.png` |
| About (`/about`) | §7.2 | `about/about-A-1440.png`, `about/about-A-390.png`, `about/about-A-1440-dark.png` (variant A only) |
| Garden index (`/garden`) | §7.3 | `garden-final/garden-1440.png`, `garden-final/garden-390.png`, `garden-final/garden-1440-dark.png`, `garden-final/garden-empty.png` (empty filter state, close-up) |
| Garden pillar (`/garden/[category]`) | §7.3, pillar-page notes | `garden-final/garden-code-1440.png`, `garden-final/garden-code-390.png` |
| Garden entry (`/[slug]`) | §7.4, variant A2 | `post/post-A2-1440.png`, `post/post-A2-390.png`, `post/post-A2-1440-dark.png` |
| Garden entry · captions | §7.4, image captions | `post/post-A2-caption.png` |
| Garden entry · code ligatures | §7.4, code blocks | `post/post-code-ligatures.png` |
| Garden entry · full-width hero image | §7.4, full-width hero image | `post/post-hero-1440.png`, `post/post-hero-390.png`, `post/post-hero-1440-dark.png`, `post/post-hero-detail.png` |

HTML sources sit beside the screenshots: `home-final/index.html`, `about/index.html` (contains A and B; only the A frames are the reference), `garden-final/index.html`, `post/wide.html` (A2), `post/hero.html` (hero image).

## Not references

These are earlier or rejected variants. Do not build from them:

- Post detail: `post/post-A-1440.png`, `post/post-A-390.png`, `post/post-A-1440-dark.png`, `post/post-A1-1440.png`, `post/post-B-1440.png`, `post/post-B-390.png`, `post/post-B-1440-dark.png`.
- About: `about/about-B-1440.png`, `about/about-B-390.png`, `about/about-B-1440-dark.png`.

Component studies (`hero/`, `navegacion-final/`, `filas-final/`, `footer/`, `dark/`, `cabeceras/`, `stickers-final/`, `botones/`) remain the reference for those components where DESIGN.md names them, but the page references above win if they differ.

## Component studies (state and detail references)

These folders document component states (hover, pressed, focus, open menu, dark) that the page mockups only show at rest. Where a study compares variants, only the approved one is a reference:

| Folder | Approved variant / what to use | DESIGN.md |
|---|---|---|
| `botones/` | Variant **B "Contorno"** only (A and C rejected) | §4.6 |
| `navegacion-final/` | Floating tab (desktop) + Menu/Close dropdown (390), all states | §4.1 |
| `stickers-final/` | Filled sticker + pink + glyph, all three stages | §4.3 |
| `filas-final/` | Final B+C row, Home vs index densities, hover/focus (`filasfinal-hover.png`) | §4.5 |
| `footer/` | Variant **A "Compacto navy"** only (B rejected) | §4.7 |
| `cabeceras/` | The 3-level header family (home, chapter, entry) | §4.12 |
| `dark/` | Dark theme with toggle, following the system | §4.13, §6.3 |

Labels inside these studies may still be in English or use earlier names (e.g. "Experience & leadership"); the page mockups and DESIGN.md text win. Helper scripts (`*.mjs`, `*.py`, `*.txt`) are not references. The `opcion-*` home studies are superseded.
