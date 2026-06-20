# lateral8 — visual redesign handoff

Drop-in replacement files for the Astro site. Everything here mirrors its real
path under `site/src/`, so you can copy the `src/` tree over your existing one.

## What changed

Replace these 8 files (same paths):

| File | Change |
|------|--------|
| `src/styles/global.css` | New `@theme` tokens (palette + 3 typefaces), scroll-reveal + underline-draw utilities, restyled `.prose` with a teal drop cap. |
| `src/components/BaseHead.astro` | Swapped Atkinson `<Font>` for Google Fonts (Instrument Serif / Newsreader / IBM Plex Mono) + added the scroll-reveal script. |
| `src/components/Header.astro` | Tinted header band, top accent rule, `lateral ∞` wordmark, mono nav. |
| `src/components/Footer.astro` | Mono colophon, "Written in plain ∞". |
| `src/layouts/BlogPost.astro` | Centered title band + Newsreader prose column + ∞ end-mark. |
| `src/pages/index.astro` | Hero statement + numbered index with underline-draw links. |
| `src/pages/articles/index.astro` | Restyled list (serif titles, mono dates). |
| `src/pages/about.astro` | Standalone minimal About (no longer uses BlogPost). |

## Nothing else needs touching

- **Content collection unchanged** — `content.config.ts` schema and all `.md`
  files work as-is. No frontmatter edits, no invented fields (the design only
  uses `title`, `description`, `pubDate`, `updatedDate`, `heroImage`).
- `FormattedDate.astro`, `consts.ts`, `rss.xml.js` — untouched.
- `HeaderLink.astro` is now unused (Header has its own links). Safe to delete or leave.
- The old `--color-parchment*` / `--font-atkinson` tokens are gone; the only
  references were in the two files being replaced. The Atkinson `.woff` files in
  `src/assets/fonts/` are no longer imported — keep or remove as you like.

## Design system (for reference)

- **Type** — Instrument Serif (display/titles/wordmark), Newsreader (article
  body), IBM Plex Mono (labels, nav, meta).
- **Color** — near-black ink `#15140f` on cool white `#fdfdfc`; one muted teal
  accent `oklch(0.53 0.11 232)`; tinted header band `oklch(0.955 0.032 222)`.
- **Motion** — sections fade up on scroll (IntersectionObserver, with no-JS and
  `prefers-reduced-motion` fallbacks); index/title links draw a teal underline
  on hover.

## Notes / options

- Fonts load from Google Fonts via `<link>`. If you'd rather self-host through
  Astro's `astro:assets` `Font` API (like the old Atkinson setup), the families
  are Instrument Serif, Newsreader, IBM Plex Mono — swap the `<link>` in
  BaseHead for `<Font>` declarations and point the `--font-*` tokens at them.
- The paper-grain body overlay from the old theme was dropped for a clean white
  surface. To bring it back, re-add the `body::before` block to `global.css`.
- Run `npm run dev` in `site/` to preview.

The original full-fidelity mockups live in the design project as
`Lateral 8 — Home.dc.html` and `Lateral 8 — Article.dc.html`.
