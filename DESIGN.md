# DESIGN.md: Eugene Leung (eugmars825) Studio Portfolio (Lusion Architecture)

## Design Read & Dials
Reading this as: Interactive Creative-Tech & Industrial Design Studio Portfolio inspired explicitly by `https://lusion.co/` (user-requested visual direction override recorded under `R-30`), combining cool lavender off-white (`#F0F1FA`) and pure black (`#000000`) scroll-polarity chapters, electric cobalt (`#1A2FFB`), real-time raw WebGL GLSL sculptures/portals, `+` crosshair registration marks, and kinetic pill controls, dial **ENERGY 3 / RHYTHM 3 / MOTION 3**.

- **ENERGY 3**: Real-time WebGL SDF glossy studio sculptures in cobalt, porcelain white, and satin obsidian paired with bold `DM Sans` display type (`8.6vw`), electric cobalt hover morphs, and lime/cobalt end-section studio badges.
- **RHYTHM 3**: Dynamic scroll-polarity chapters alternating cool lavender `#F0F1FA` (Hero, Statement + Pinned 4-Stop Reel, Featured Work 2-col staggered grid, Complete 21-Work Ledger, Practice Monograph), pure black `#000000` (WebGL Portal Journey + Craft Accordion, Closing CTA, Bottom Overscroll Bar), and pure white `#FFFFFF` (Footer).
- **MOTION 3**: Fast `000 -> 100` preloader, pointer-reactive WebGL hero sculpture with click pulse, volumetric WebGL portal shader tied to scroll progress, animated header waveform toggle, dot-expanding cobalt pills, upward-filling cobalt reel CTA, sticky 4-stop Showcase Reel and 3-stop Dark Journey accordion (`scroll-snap-type: y proximity`), floating 3-card menu drawer, wheel-stepped modal gallery, and full `prefers-reduced-motion: reduce` / mobile fallbacks.

## Palette & Measured Contrast (`antislop-human/contrast-check.py`)

### Primary Light Polarity (`#F0F1FA` / `#FFFFFF`)
| Token / Pairing | Foreground | Background | Ratio | Verdict |
| :--- | :--- | :--- | :--- | :--- |
| `ink / offwhite` | `#0B0D17` | `#F0F1FA` | `17.22:1` | PASS (AA/AAA) |
| `secondary / offwhite` | `#3C4052` | `#F0F1FA` | `9.12:1` | PASS (AA/AAA) |
| `muted / offwhite` | `#54596E` | `#F0F1FA` | `6.16:1` | PASS (AA) |
| `muted / white` | `#54596E` | `#FFFFFF` | `6.93:1` | PASS (AA) |
| `white / cobalt` | `#FFFFFF` | `#1A2FFB` | `7.39:1` | PASS (AA/AAA) |
| `white / darkblue` | `#FFFFFF` | `#071BDF` | `9.41:1` | PASS (AA/AAA) |
| `cobalt / offwhite` | `#1A2FFB` | `#F0F1FA` | `6.56:1` | PASS (AA) |
| `cobalt / white` | `#1A2FFB` | `#FFFFFF` | `7.39:1` | PASS (AA/AAA) |
| `white / greyblue` | `#FFFFFF` | `#2B2E3A` | `13.51:1` | PASS (AA/AAA) |
| `ink / darkwhite` | `#0B0D17` | `#E4E6EF` | `15.55:1` | PASS (AA/AAA) |
| `border_ctrl / offwhite` | `#767B91` | `#F0F1FA` | `3.72:1` | PASS (Non-text 3:1) |

### Dark Polarity Chapters & Optional Global Dark Mode (`#000000` / `#06070D`)
| Token / Pairing | Foreground | Background | Ratio | Verdict |
| :--- | :--- | :--- | :--- | :--- |
| `white / black` | `#FFFFFF` | `#000000` | `21.00:1` | PASS (AA/AAA) |
| `secondary / black` | `#C2C6DC` | `#000000` | `12.40:1` | PASS (AA/AAA) |
| `muted / black` | `#9499B3` | `#000000` | `7.47:1` | PASS (AA/AAA) |
| `cobalt_link / black` | `#7C93FF` | `#000000` | `7.47:1` | PASS (AA/AAA) |
| `border_ctrl / black` | `#686D85` | `#000000` | `4.11:1` | PASS (Non-text 3:1) |
| `ink / lime` | `#0B0D17` | `#C1FF00` | `16.21:1` | PASS (AA/AAA) |

## Decision Log (`R-31` One-Line Reasons)
- **Visual Direction (`R-30` override)**: User explicitly asked to restyle the site to match `https://lusion.co/`; applied its structural, chromatic, WebGL, and kinetic vocabulary while using 100% original Eugene Leung (`eugmars825`) content, zero fictional copy, and zero emojis.
- **Typography**: `DM Sans` (`400/500/700`) provides the clean geometric Neo-Grotesque voice closest to Lusion's `Aeonik`, paired with `IBM Plex Mono` (`400/500`, `tabular-nums`) for technical tags, CAD specs, and registration readouts.
- **WebGL Without Bloat**: Hand-authored raw WebGL1 GLSL ES 1.0 SDF raymarching (`LusionHeroCanvas`) and volumetric portal (`LusionPortalCanvas`) shaders replace heavy Three.js bundles (`0` `three-*.js` chunks), pause automatically when offscreen, expose a header waveform pause toggle (`R-39`), and degrade cleanly to CSS gradients if WebGL is unavailable.
- **Universal Zero-Crop Content Fit**: Every content `<img>` (Showcase Reel, Featured Work 2-col grid, Dark Journey plate, `04 / 21 WORKS` mono-color cover, and Case-Study Lightbox) uses `object-fit: contain` so no software banner (`Vela Browser`, `CrossMac`, `CamUP`) or CAD sheet (`Envy V2`, `Bike Trailer`) ever clips text or edges.
- **Auto-Inverting Header & Floating 3-Card Menu**: Fixed top bar detects dark polarity chapters (`#journey`, `#end-section`, `#bottom-bar`) and inverts cleanly; top-right floating 3-card drawer houses primary links, Surface Mode toggle + discipline filters, and the `UXdsf Studio` labs card.
- **Privacy & Copy Hygiene**: Zero phone numbers, personal emails, addresses, student IDs, QR codes, em dashes, en dashes, or decorative emojis.
