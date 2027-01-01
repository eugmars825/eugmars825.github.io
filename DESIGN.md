# DESIGN.md: Eugene Leung (eugmars825) Studio Portfolio

## Design Read & Dials
Reading this as: Editorial Industrial-Design & Open-Source Software Studio Portfolio for hiring leads, engineers, and design collaborators, in a tactile drafting-monograph and architectural-index visual language, dial **ENERGY 3 / RHYTHM 3 / MOTION 2**.

- **ENERGY 3**: High-contrast editorial display serif paired with real KeyShot renders and flagship software previews.
- **RHYTHM 3**: Every band shifts composition: split hero + 3D orbit, 60/40 flagship lead + 2-up cards + 3-up PWA strip, asymmetric 7/5 & 6/6 drafting plates, filterable 20-row index ledger, and 2-column career monograph.
- **MOTION 2**: Scroll-triggered entrance transitions on the GPU (`transform`, `opacity`), spring-morphed filter tab indicator (`stiffness: 450, damping: 36, mass: 0.8`), interactive 3D orbital discipline map with explicit pause control, and animated case-study lightbox dialog. All non-essential motion honors `prefers-reduced-motion: reduce`.

## Scope Note (`/stringers`)
This deliverable is a desktop-first editorial web portfolio with responsive tablet and mobile breakpoints (`1440px`, `1024px`, `768px`, `390px`), so it uses web monograph architecture rather than mobile-native iOS chrome while applying mobile ergonomics (`>= 44px` tap targets, zero horizontal overflow, spring physics, tactile `:active` press scale).

## Palette & Measured Contrast (`antislop-human/contrast-check.py`)
60-30-10 warm drafting neutral base + single clickable Studio Vermilion accent.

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
| `link / base` | `#F47B5B` | `#141311` | `6.92:1` | PASS (AA) |
| `link / card` | `#F47B5B` | `#201D1A` | `6.25:1` | PASS (AA) |
| `border_ctrl / base` | `#7C756C` | `#141311` | `4.08:1` | PASS (Non-text 3:1) |
| `border_ctrl / card` | `#7C756C` | `#201D1A` | `3.69:1` | PASS (Non-text 3:1) |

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

## Decision Log (R-31 One-Line Reasons)
- **Color**: Warm charcoal and archival bone surfaces keep focus on full-color KeyShot renders and app banners, reserving vermilion strictly for clickable primary actions and focus indicators.
- **Theme**: Dark mode defaults to match CAD/KeyShot studio lighting and dark-mode desktop tool screenshots, paired with a full-parity archival Light mode toggle.
- **Typography**: `Instrument Serif` carries industrial monograph display headings, `Plus Jakarta Sans` handles clear UI reading, and `IBM Plex Mono` (`<= 0.82rem` only, `tabular-nums`) labels CAD dimensions, dates, and row indexes.
- **Layout**: Distinct asymmetric layouts per section differentiate the flagship lead (`Vela Browser`), the 5 physical/CAD plates (`01` to `05`), and the scannable 20-work ledger.
- **Radii**: Tight architectural corners (`2px`, `4px`, `6px`) match physical engineering drawings and prevent uniform pill shapes.
- **Surfaces & Shadows**: Flat matte cards with crisp hairline borders replace floating shadows, glassmorphism blur, background dot grids, and neon glow; elevation shadow is reserved solely for the open case-study modal.
- **3D Orbital Map**: Connects the physical industrial studies and 4 software groups spatially with a real Pause/Play button and `prefers-reduced-motion` default pause.
- **Icons**: Simple monochrome inline SVGs (`sun`, `moon`, `play`, `pause`, `menu`, `close`, `chevron`) strictly tied to interactive UI actions, with zero decorative emojis or marketing badges.
- **Privacy**: Phone numbers, personal emails, home addresses, student IDs, and personal certification QR codes are intentionally excluded from all public copy and extracted PDF renders.
