# Wang Zhai Personal Site — Redesign Specification (Final Locked)

## 1. Core Architectural Philosophy: Open Notebook (直接落墨方格纸)

- **The graph paper IS the page**: No boxed card soup, no heavy pill navbars, no cluttered button rings. Navigation, four-quarter index, scoresheet archive, TOC, and margin sidenotes are inked directly onto the dense engineering graph paper and structured solely by hairline dashed rules, spacing, and typography.
- **Physical Paper Objects (Strictly 2 Exceptions)**:
  1. The taped hand-drawn portrait (`avatar-sketch.jpg`) with translucent masking tape.
  2. The elevated thin manuscript sheet (`.article-sheet`, `1px` fine pencil edge + gentle shadow + masking tape) exclusively on long-form blog posts for comfortable equation and prose reading.

## 2. Locked Visual System

- **Dual Modes**:
  - Light (Vintage Kraft-Cream Graph Paper): `#E2D8C3` canvas, `#F5EFE3` manuscript sheet, `#171411` / `#2A2520` ink.
  - Dark (Monochrome Chalkboard): `#171715` canvas, `#21211D` manuscript sheet, `#F3EFE4` / `#DCD6C8` chalk ink.
- **Grid**: Ultra-dense `14px` minor / `70px` major graph paper lines.
- **Sole 5% Accent**: Hero Blue-Black Fountain Pen (`#243B55` Light / `#9DBBD9` Dark).
- **Typography**: `LXGW Marker Gothic` (display) + `LXGW WenKai Screen` (body) + `Maple Mono` / `JetBrains Mono` (mono/notation).

## 3. Navigation & Restrained Chess Metaphors

- **Borderless Transparent Ink Header**:
  - Left: pure-ink wordmark (`王翟` / `Wang Zhai`).
  - Right: pure-ink links (`写作` · `关于` · `EN`) + **1 minimalist hand-drawn line-art SVG Chess Clock** toggling Light/Dark with circular ink-wash `View Transition`.
  - No top `⌘K` ring or speaker icon (`⌘K` / `Ctrl+K` remains globally bound via keyboard; optional wood-click audio toggle lives inside `⌘K`).
- **Chess Metaphor Boundary**:
  - Kept strictly to: (1) minimalist line-art SVG Chess Clock in Header, (2) `01.` `02.` scoresheet numbering + unboxed pure-ink `!? / ∞ / !!` maturity margin annotations, (3) slim top reading progress rule on posts.
  - Zero chess articles, zero chess pieces on the 4 quarters.

## 4. Page Structure

- **Homepage (`/` & `/en/`) — 3 Clean Sections**:
  1. **Hero**: Silent Pollen graphite-dot `WANG ZHAI` spring title + concise human intro (key phrase circled in blue-black ink) + light text links | right: taped portrait | subtle cursor equipotential lines in background.
  2. **Four Quarters (Borderless Index)**: `物理` / `量化` / `音乐` / `随笔` separated by hairline dashed rules, paired with 4 custom minimalist line-art SVG topic icons (`CategoryIcon.astro`).
  3. **Recent Writing (Borderless Scoresheet)**: Directly inked onto graph paper (`01.`..`05.`) with unboxed pure-ink `!? / ∞ / !!` notes.
  - No "Now / On the Desk" section or vinyl widget.
  - 4-frame custom Paper Hero walking sprite (`PaperHeroWalker.astro`) along the bottom page margin.
- **Writing Archive (`/blog`)**: Borderless underline topic tabs + bottom-line pencil search + borderless scoresheet rows.
- **Article Page (`/blog/[...slug]`)**: Thin `.article-sheet` manuscript + Sibling Crumbs (topic icon) + slim top progress bar + borderless left TOC + right graph-paper Tufte sidenotes + KaTeX + borderless Giscus section.
- **About Page (`/about`)**: Borderless bio + taped portrait + 4 borderless quarter notes + quiet postcard footer with blue-black SVG signature.
