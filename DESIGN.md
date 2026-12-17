# DESIGN.md

Design rules for victordechaisemartin.github.io. They describe what is built in
`ressources/styles/style.css` and `ressources/scripts/main.js`.

**Direction:** gsap.com's scale, dark stage, bright colours and outlined buttons, with
artwork drawn from Victor's own subject: data that goes from noise to a pattern.
**Do not** go back to the earlier look: grey `#1B1B1B` page, cyan headings, white project
cards, filled buttons, AI-generated banner images.
**Do not** copy GSAP's logo, illustrations, text or curly-bracket labels.

## Colours

| Token | Value | Role |
|---|---|---|
| `--black` | `#0e100f` | Page background |
| `--panel` | `#1b1b1b` | Code blocks and plots only (matches the plots' own background) |
| `--cream` | `#fffce1` | Text and button outlines; background of the footer and the about opening |
| `--soft` | `#b5b3a0` | Dates, captions, inactive nav links |
| `--line` | `#42433d` | 1px dividers |
| `--orange` | `#ff8709` | Jobs, on the timeline and the about page |
| `--lilac` | `#9d95ff` | School names on the about page (also cancer detection, below) |

Each project owns one colour, set with a class that defines `--accent`:

| Class | Value | Project |
|---|---|---|
| `.c-cyan` | `#7df9ff` | Traffic forecasting (also the default accent and focus colour) |
| `.c-pink` | `#fec5fb` | Diabetes analysis |
| `.c-lilac` | `#9d95ff` | Cancer detection |
| `.c-lime` | `#abff84` | Toxic comment classification |

Headings stay cream. Project colours are for project names, artwork, code and small marks.

## Typography

Inter Tight only, self-hosted in `ressources/fonts/` (weights 400 and 600). Headings are
weight 600 with tight tracking, sentence case, left-aligned, and sized with `clamp()`.
No justified text, no all-caps labels.

## Components

- **Buttons:** outlined pills that fill on hover, never filled at rest. `.cta-button` by
  default, `.lm-button` in project rows, `.cta-button-lead` (gradient outline) for the one
  main action on a page, `.cta-button-dark` on cream.
- **Logo:** nine cream dots in a V, no box around it. On hover the dots scatter and settle
  back in the project colours. The browser tab icons (`favicon.svg`, `favicon.ico`,
  `apple-touch-icon.png`) use the same V on black.
- **Top bar:** the only navigation. Projects, About me and Contact in bold cream text, with
  the current page underlined in cream. No pill, no grey.
- **Home opening:** role, tagline and one button (Download CV) under the name; the dots and
  their buttons on the right, with a link to the selected project. Don't repeat the top bar.
- **Project row** (`.project`): artwork left, name in the project colour, one large sentence,
  one button. No cards, no boxes.
- **Artwork:** an empty `<div class="art" data-art="bars|curve|cells|talk">`, drawn by
  `main.js`. A new project needs a new drawing there and a colour class.
- **Split section** (`.split`): heading on the left, stays in view while the content scrolls.
- **Timeline:** built by `main.js` from the `#entries` list in `index.html`. To add a job,
  add an `<li>` with its dates; don't edit the script.
- **Footer:** cream, same HTML on every page. CSS hides the parts that would repeat on the
  about and contact pages.

## Motion

One big moment: the dots on the home page. The artwork draws itself once when it comes into
view. Everything else only reacts to the visitor. No fade-in on sections. Respect
`prefers-reduced-motion`.

## Layout

Mobile-first with a single breakpoint at 768px. Content is at most 1440px wide. Depth comes
from colour, never from shadows.
