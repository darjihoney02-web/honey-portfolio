# Honey Darji — Personal Developer Portfolio (v2 Editorial Redesign)

A lightweight, responsive, single-page developer portfolio built with **vanilla HTML5, CSS3, and JavaScript** — zero frameworks, zero build step, zero unnecessary dependencies.

## Design Direction

Inspired by the visual craft and editorial architecture of modern software-engineering studios (benchmarked against Alian Software's layout quality — with 100% original branding, copy, visuals, and code):

- **Light editorial default canvas** (`#f2f5fd` / `#ffffff`) with an optional **Dark mode toggle** (`#0b0f1f`).
- **Royal Indigo (`#253d98`) + Coral (`#ff5a5f`)** color system punctuated by dramatic **inset deep-indigo rounded showcase bands**.
- **Floating frosted-glass sticky pill navigation** + scroll progress rail.
- **Hero quick-explore search bar** (honest client-side deterministic lookup).
- **Interactive tabbed focus workbench** (5 focus tracks).
- **Dual-row infinite stack marquee** with accessible Pause/Play control and Full Grid view toggle (zero fake percentages).
- **Sticky-stacking alternating case studies** with interactive client-side UI previews and a native `<dialog>` details modal.
- **Horizontal 4-stage journey arc** anchored strictly at `2025`.
- **Asymmetric 12-column bento grid** highlighting confirmed academics (`8.64`, `9.09`, `2nd Rank`), Nirman Club **Member**, and categorized participation.

## Structure

```text
e:\PORTFOLIO\
├── index.html          # Semantic HTML5 markup & accessible dialogs
├── css\styles.css      # Editorial design tokens, bands, sticky cards, responsive layouts
├── js\data.js          # Verified portfolio data (zero fabricated claims)
├── js\main.js          # Theme, ask bar, workbench tabs, marquee, sims, filters, modal, mailto
├── assets\favicon.svg  # Custom HD monogram favicon (indigo + coral)
└── README.md           # Project overview & local instructions
```

## Running Locally

```powershell
cd e:\PORTFOLIO
py -m http.server 5500
```

Open **`http://localhost:5500`** (or double-click `index.html`).
