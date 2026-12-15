# DESIGN.md

Living design reference for victordechaisemartin.github.io.
**Rule:** Victor's brand wins on colours and fonts. Reference sites win on layout and feel.
**Edit discipline:** every decision that overrides a default goes in the Decision Log.

---

## 1 · Colours

Victor's palette is the source of truth. No colour from the reference files overrides these.

| Token | Value | Role |
|---|---|---|
| `--color-canvas` | `#1B1B1B` | Page background — every section sits on this single dark stage |
| `--color-cyan` | `#7DF9FF` | Primary accent, active nav underline, filled CTA, h1/h2 headings |
| `--color-cyan-hover` | `#6EC6FF` | CTA hover state (slight cool shift) |
| `--color-text` | `#ffffff` | Body text, nav links, all default foreground |
| `--color-muted` | `#aaaaaa` | Subtitles, timestamps, job dates/locations, captions |
| `--color-surface` | `#242424` | One step lifted from canvas — code blocks, nested cards |
| `--color-hairline` | `#333333` | Section dividers, nav pill background |
| `--color-card-bg` | `#ffffff` | Project cards (white on dark — intentional contrast pop) |
| `--color-card-text` | `#1B1B1B` | Text inside white project cards |

**Domain badge palette** — colour-as-taxonomy, borrowed directly from the GSAP reference approach:

| Badge | Value |
|---|---|
| Time Series | `#7DF9FF` (brand cyan) |
| Healthcare | `#fec5fb` (pink) |
| Computer Vision | `#9d95ff` (lilac) |
| NLP | `#abff84` (light green) |

Each badge uses its hue as border + text, transparent fill, so it never competes with the cyan.
*(Decision: D-006)*

---

## 2 · Typography

Font family stays Victor's current stack — no new font imports.

```
'Segoe UI', Tahoma, Geneva, Verdana, sans-serif
```

Type scale is lifted from the GSAP reference's hierarchy logic: tight negative tracking on display/heading sizes, loose line-height on body. Numbers are adapted for the smaller screen real-estate of a personal portfolio (the 224px GSAP hero is not ported over).

| Role | Size | Weight | Line height | Tracking | Current use |
|---|---|---|---|---|---|
| `--text-display` | 3rem (48px) | 700 | 1.0 | -0.03em | Hero name on home |
| `--text-heading` | 2.5rem (40px) | 700 | 1.1 | -0.02em | Section h2 headings |
| `--text-subheading` | 1.5rem (24px) | 600 | 1.2 | -0.01em | Job/school h3 |
| `--text-body-lg` | 1.1rem (17.6px) | 400 | 1.6 | 0 | About/project body |
| `--text-body` | 1rem (16px) | 400 | 1.5 | 0 | Nav links, labels, buttons |
| `--text-caption` | 0.85rem (13.6px) | 400 | 1.4 | 0 | Badge labels, cert names, timestamps |

---

## 3 · Spacing

Base unit 4px, from GSAP reference. *(Decision: D-007)*

| Token | Value | Use |
|---|---|---|
| `--space-1` | 4px | — |
| `--space-2` | 8px | Icon gap, tight inline spacing |
| `--space-3` | 12px | Between badge and button |
| `--space-4` | 16px | Default element gap |
| `--space-6` | 24px | Card padding, button padding horizontal |
| `--space-8` | 32px | Between job entries, between school entries |
| `--space-16` | 64px | Between major sections on a page |
| `--space-20` | 80px | Section-to-section gap (from GSAP) |

Page max-width: **1280px** (up from current 1200px). *(Decision: D-008)*

---

## 4 · Shapes & Elevation

From GSAP reference: **no box-shadows**. Depth comes from surface steps and border-radius only. *(Decision: D-009)*

| Element | Radius | Notes |
|---|---|---|
| Buttons | `10px` | Victor's existing value — keep (GSAP uses 100px pill, too extreme for this site) |
| Domain badges | `20px` | Pill feel without full 9999px |
| Project cards | `10px` | Victor's existing value |
| Cert badge images | `0` | Let the artwork speak |
| Nav pill | `10px` | Existing |

Section dividers: 1px `#333333` horizontal rules between major content blocks, full content width. *(Decision: D-010)*

---

## 5 · Components

### Primary CTA Button
Filled `#7DF9FF`, text `#1B1B1B`, `10px` radius, `12px` / `25px` padding, font-weight bold.
Hover: `#6EC6FF` fill, white text.
*Victor's brand identity — the cyan fill is the site's one strong chromatic signal. Keep filled. (D-003)*

### Secondary / Ghost Button
Transparent fill, `2px solid #7DF9FF` border, `#7DF9FF` text.
Hover: fills to `#7DF9FF`, text to `#1B1B1B`.
*Borrowed from GSAP's outlined-pill system. Used for Download CV and secondary actions. (D-003)*

### Nav Links
No background, white text `16px`, active state: 3px `#7DF9FF` underline 2px below the text.
Nav sits inside a `#333` pill container. Hover state: same 3px cyan underline.

### Project Cards
White (`#ffffff`) background, `10px` radius, no box-shadow.
Image top, then h2 `#1B1B1B`, description `#1B1B1B`, domain badge, Learn More button.
*The white card on a dark canvas creates intentional contrast — from GSAP's "cream surface callout" idea. (D-011)*

### Domain Badges
Outlined pill: `1px solid <hue>`, `<hue>` text, transparent fill, `20px` radius, `3px` / `10px` padding, `0.75rem` bold.
Four hues: cyan (Time Series), pink (Healthcare), lilac (Computer Vision), light green (NLP). *(D-006)*

### Work / School Entry Block
h3 in `#7DF9FF`, title + dates in `#aaa` italic, bullet list in white. Bottom margin `50px` between entries.

### Certifications Grid
Flex row, `2rem` gap, wraps on mobile.
Each item: `140px` wide, column-flex, centered. Badge image `100px × 100px` object-fit contain.
Name below in `#aaa` `0.85rem`.

### Section Headings (h2)
`#7DF9FF`, `2.5rem`, bottom border `2px solid #fff`, padding-bottom `10px`.
*The white underline grounds the cyan heading on the dark canvas — visual anchor.*

### Footer
`#1B1B1B` background (same as canvas), centered `#aaa` text, `1px #333` top border.

---

## 6 · Layout Patterns

Borrowed from GSAP: single dark canvas, full-bleed sections, max-width container centred.

**Home hero:** illustration left + content right on desktop (flex row), stacked on mobile.
**About:** single-column, max ~800px readable width, sections separated by implicit whitespace.
**Projects grid:** 2-column flex row on desktop, single column on mobile. Cards `400px` wide with `20px` margin.
**Project pages:** `max-width ~900px`, centred, `.project-content` with code blocks and plot figures.
**Contact:** centred column, `max-width 600px` for the form.

Mobile breakpoint: `768px` (existing). No change.

---

## 7 · Decision Log

Every design choice that isn't obvious gets a numbered entry. Future changes go here first.

| # | Date | Decision | Reason |
|---|---|---|---|
| D-001 | 2026-12-16 | Canvas `#1B1B1B` (not GSAP's `#0e100f`) | Victor's existing brand. The two-point difference in lightness is barely visible; not worth a migration. |
| D-002 | 2026-12-16 | Cyan `#7DF9FF` replaces GSAP cream `#fffce1` as the "light on dark" accent | Victor's brand. Cyan reads as technology/data; cream would feel like a wholesale GSAP copy. |
| D-003 | 2026-12-16 | Primary CTA stays **filled** cyan, secondary CTA is ghost/outlined | Filled primary is Victor's existing brand signal. Ghost secondary (added in Dec build) adds hierarchy without diluting it. GSAP is outlined-only but that system works because the GSAP gradient stroke reads as the CTA — Victor has no gradient. |
| D-004 | 2026-12-16 | Font family stays Segoe UI stack | No new font imports = no render-blocking requests. DM Sans or Inter noted as a future upgrade if the site moves to a build step. |
| D-005 | 2026-12-16 | Button radius `10px`, not GSAP's `100px` pill | GSAP's pill radius is signature to that brand and would look borrowed here. `10px` is softer than a hard rectangle without going full pill. |
| D-006 | 2026-12-16 | Domain badges use colour-as-taxonomy (cyan / pink / lilac / green) | Directly from GSAP's category label pattern — the strongest layout idea in the reference. Each badge colour maps to one domain and never reappears elsewhere. |
| D-007 | 2026-12-16 | Spacing base unit 4px, section gap 80px | From GSAP reference. Current CSS has inconsistent padding values (20px, 50px, 100px with no system). Will migrate gradually as sections are rebuilt. |
| D-008 | 2026-12-16 | Page max-width 1280px | From GSAP reference (up from current 1200px). Gives more breathing room on large screens with minimal change. |
| D-009 | 2026-12-16 | No box-shadows | From GSAP reference. Depth via surface-step and border-radius only. Existing `.cta-button` box-shadow is the one exception — it stays until buttons are rebuilt in a future pass. |
| D-010 | 2026-12-16 | 1px `#333` horizontal section dividers | From GSAP reference. Not yet applied to all sections — add as each section is rebuilt. |
| D-011 | 2026-12-16 | Project cards stay **white** on dark canvas | Intentional contrast pop, analogous to GSAP's "cream surface callout card" idea. If cards move to a dark surface in future, all internal text colours need revisiting. |
