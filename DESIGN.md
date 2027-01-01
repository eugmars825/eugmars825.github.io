# DESIGN.md: Eugene Leung (eugmars825) Studio Portfolio

## Design Read & Dials
Reading this as: Kinetic Editorial Industrial-Design & Open-Source Software Studio Portfolio for hiring leads, engineers, and design collaborators, combining bold condensed billboard headings, real KeyShot studio renders, and a drafting-monograph ledger, dial **ENERGY 3 / RHYTHM 3 / MOTION 3**.

- **ENERGY 3**: High-contrast condensed uppercase display (`Barlow Condensed 800`) paired with italic serif accents (`Instrument Serif`), real KeyShot renders, and a full-bleed Studio Vermilion craft band breaking neutral monotony.
- **RHYTHM 3**: Every band occupies its own dedicated full-viewport page and shifts structure and surface: monumental typographic opening hero, cinema-wide 4-stop Featured Works stage (`#featured`), sticky scroll-scrubbed 3-act showcase reel, full-bleed vermilion accordion band, rotated toolchain spec cloud, 60/40 flagship spotlight + 2-up cards + 3-up PWA strip, asymmetric CAD archive plates, filterable 21-work ledger with `mono-color` editorial cover, 2-column career monograph, and deep charcoal editorial footer.
- **MOTION 3**: Full-viewport paged vertical choreography (`--page-h: calc(100vh - 68px)`, `scroll-snap-type: y proximity`, live right-edge `01..09` page rail at `>= 1360px`), calm ambient 5-slide studio render background slideshow behind `#top` (with `Pause BG`/`Next` controls and WCAG-verified Dark/Light scrims), page-level reading progress bar, dedicated cinema-wide 4-plate Featured Works sticky stage (`Various Bike Trailer`, `Envy V2`, `CrossMac`, `Vela Browser`) with universal `object-fit: contain` zero-crop framing, sticky scroll-scrubbed 3-act showcase reel, sticky scroll-driven Studio Vermilion accordion band, horizontal scroll drift across the toolchain spec cloud, wheel/scroll stepping across multi-plate lightbox galleries, full-screen `100dvh` navigation drawer, and spring-morphed filter tabs. Every sticky scroll band also supports direct click/keyboard jumping and collapses cleanly under `prefers-reduced-motion: reduce`, `<= 1023px` width, or `<= 699px` viewport height.

## Scope Note (`/stringers`)
This deliverable is a desktop-first editorial web portfolio with responsive tablet and mobile breakpoints (`1440px`, `1024px`, `768px`, `720x450` zoom reflow, and `390px`), so it uses web monograph architecture rather than mobile-native iOS chrome while applying mobile ergonomics (`>= 44px` tap targets, zero horizontal overflow, spring physics, tactile `:active` press scale).

## Palette & Measured Contrast (`antislop-human/contrast-check.py`)
60-30-10 warm drafting neutral base + single clickable Studio Vermilion accent, with a full-bleed Studio Vermilion section band and Deep Charcoal editorial footer.

### Dark Mode ("Studio Darkroom", default)
| Token / Pairing | Foreground | Background | Ratio | Verdict |
| :--- | :--- | :--- | :--- | :--- |
| `primary / base` | `#F5F2EB` | `#141311` | `16.61:1` | PASS (AA/AAA) |
| `primary / card` | `#F5F2EB` | `#201D1A` | `15.00:1` | PASS (AA/AAA) |
| `primary / recessed` | `#F5F2EB` | `#0E0D0C` | `17.37:1` | PASS (AA/AAA) |
| `secondary / base` | `#C6BFB5` | `#141311` | `10.19:1` | PASS (AA/AAA) |
| `secondary / card` | `#C6BFB5` | `#201D1A` | `9.20:1` | PASS (AA/AAA) |
| `muted / base` | `#9D968C` | `#141311` | `6.34:1` | PASS (AA) |
| `muted / card` | `#9D968C` | `#201D1A` | `5.73:1` | PASS (AA) |
| `btn_text / primary` | `#120B08` | `#E65532` | `5.30:1` | PASS (AA) |
| `btn_text / primary_hover` | `#120B08` | `#F26B49` | `6.48:1` | PASS (AA) |
| `btn_text / primary_active` | `#120B08` | `#DE4E2C` | `4.86:1` | PASS (AA) |
| `pill_text / primary` | `#140C09` | `#E65532` | `5.26:1` | PASS (AA) |
| `pill_text / primary_hover` | `#140C09` | `#F26B49` | `6.42:1` | PASS (AA) |
| `link / base` | `#F47B5B` | `#141311` | `6.92:1` | PASS (AA) |
| `link / card` | `#F47B5B` | `#201D1A` | `6.25:1` | PASS (AA) |
| `border_ctrl / base` | `#7C756C` | `#141311` | `4.08:1` | PASS (Non-text 3:1) |
| `border_ctrl / card` | `#7C756C` | `#201D1A` | `3.69:1` | PASS (Non-text 3:1) |
| `pill_border / base` | `#F47B5B` | `#141311` | `6.92:1` | PASS (AA/Non-text) |

### Light Mode ("Archival Monograph")
| Token / Pairing | Foreground | Background | Ratio | Verdict |
| :--- | :--- | :--- | :--- | :--- |
| `primary / base` | `#171411` | `#F5F1E8` | `16.28:1` | PASS (AA/AAA) |
| `primary / card` | `#171411` | `#FFFFFF` | `18.35:1` | PASS (AA/AAA) |
| `primary / recessed` | `#171411` | `#EAE4D9` | `14.50:1` | PASS (AA/AAA) |
| `secondary / base` | `#474139` | `#F5F1E8` | `8.94:1` | PASS (AA/AAA) |
| `secondary / card` | `#474139` | `#FFFFFF` | `10.08:1` | PASS (AA/AAA) |
| `muted / base` | `#635B51` | `#F5F1E8` | `5.92:1` | PASS (AA) |
| `muted / card` | `#635B51` | `#FFFFFF` | `6.68:1` | PASS (AA) |
| `btn_text / primary` | `#FFFFFF` | `#B83214` | `5.99:1` | PASS (AA) |
| `btn_text / primary_hover` | `#FFFFFF` | `#9B280E` | `7.77:1` | PASS (AA) |
| `btn_text / primary_active` | `#FFFFFF` | `#7F1F0A` | `9.99:1` | PASS (AA) |
| `link / base` | `#A62C11` | `#F5F1E8` | `6.23:1` | PASS (AA) |
| `link / card` | `#A62C11` | `#FFFFFF` | `7.02:1` | PASS (AA) |
| `border_ctrl / base` | `#766D62` | `#F5F1E8` | `4.51:1` | PASS (AA/Non-text) |
| `border_ctrl / card` | `#766D62` | `#FFFFFF` | `5.08:1` | PASS (AA/Non-text) |
| `pill_border / base` | `#B83214` | `#F5F1E8` | `5.32:1` | PASS (AA/Non-text) |

### Full-Bleed Studio Vermilion Band & Deep Charcoal Footer (Both Themes)
| Token / Pairing | Foreground | Background | Ratio | Verdict |
| :--- | :--- | :--- | :--- | :--- |
| `vermilion_ink / vermilion_bg` | `#FFFFFF` | `#B83214` | `5.99:1` | PASS (AA) |
| `vermilion_ink / vermilion_hover` | `#FFFFFF` | `#9B280E` | `7.77:1` | PASS (AA/AAA) |
| `vermilion_muted / vermilion_bg` | `#F5F1E8` | `#B83214` | `5.32:1` | PASS (AA) |
| `vermilion_active_ink / active_bg` | `#F5F1E8` | `#140C09` | `17.15:1` | PASS (AA/AAA) |
| `vermilion_active_accent / active_bg` | `#F47B5B` | `#140C09` | `7.21:1` | PASS (AA/AAA) |
| `footer_ink / footer_bg` | `#F5F2EB` | `#141210` | `16.71:1` | PASS (AA/AAA) |
| `footer_muted / footer_bg` | `#B8B0A5` | `#141210` | `8.71:1` | PASS (AA/AAA) |
| `footer_link / footer_bg` | `#F47B5B` | `#141210` | `6.97:1` | PASS (AA) |

## Decision Log (R-31 One-Line Reasons)
- **Color**: Warm charcoal and archival bone surfaces keep focus on full-color KeyShot renders and app banners, reserving vermilion for clickable primary actions, focus indicators, and one high-conviction full-bleed craft band.
- **Theme**: Dark mode defaults to match CAD/KeyShot studio lighting and dark-mode desktop tool screenshots, paired with a full-parity archival Light mode toggle.
- **Typography**: `Barlow Condensed` (`700/800`) delivers physical poster impact on display headlines, `Instrument Serif` adds italic studio monograph contrast for project titles and expressive keywords, `Plus Jakarta Sans` handles clear UI reading, and `IBM Plex Mono` (`<= 0.86rem`, `tabular-nums`) labels CAD dimensions, dates, and row indexes.
- **Layout**: Distinct asymmetric bands (frameless hero, sticky scroll showcase reel, vermilion accordion band, rotated spec cloud, flagship spotlight, CAD plates, 21-row index, career monograph, dark editorial footer) draw kinetic structural inspiration from tactile product showcase sites (`b-egg.farm`) without cloning brand motifs or colors (`R-30`).
- **Radii**: Tight architectural corners (`2px`, `4px`, `6px`) match physical engineering drawings; rounded pill shapes are reserved strictly for the interactive toolchain spec stamps (`#toolkit`) to create clear visual contrast against the structural ledger.
- **Surfaces & Shadows**: Single `backdrop-filter: blur(8px)` on the sticky header only (`R-10`); matte hairline surfaces replace glassmorphism spam, background dot grids, and neon glow, with shadow reserved strictly for the open case-study modal.
- **Hero Ambient Background Slideshow**: Added a 5-slide pure-render backdrop (`Bike Trailer`, `LEGO Space V`, `Envy Studio`, `Scale Model`, `Control Drawing`) behind `#top` using `Pause BG` / `Next` controls (`R-39` / WCAG `2.2.2`), `prefers-reduced-motion` freeze, and directional Dark/Light scrims keeping worst-case contrast at `>= 5.03:1` (Dark `#292826`) and `>= 5.40:1` (Light `#EAE7DE`) even over pure white/black image pixels.
- **Zero-Crop Universal Content Fit**: All 7 content image containers use `object-fit: contain` with native aspect ratios; only the decorative `.hero-bg-img` backdrop layer uses `object-fit: cover`.
- **Icons**: Simple monochrome inline SVGs (`sun`, `moon`, `menu`, `close`, `chevron`, `plus`, `minus`) strictly tied to interactive UI actions, with zero decorative emojis or marketing badges.
- **Privacy**: Phone numbers, personal emails, home addresses, student IDs, and personal certification QR codes are intentionally excluded from all public copy and extracted PDF renders.
