# DESIGN.md: Eugene Leung (eugmars825) Studio Portfolio (Monochrome Black & White)

## Design Read & Dials
Reading this as: Monochrome Black & White Interactive Creative-Tech & Industrial Design Studio Portfolio retaining the structural rhythm, typography, raw WebGL shaders, and kinetic controls inspired by `https://lusion.co/` (user-requested `R-30` overrides: Lusion architecture, pure Black & White main theme, looping 16:9 showreel `<video>`, and full 21-work visual card gallery), dial **ENERGY 3 / RHYTHM 3 / MOTION 3**.

- **ENERGY 3**: Real-time monochrome WebGL SDF glossy studio sculptures in brushed silver, porcelain white, and satin obsidian paired with bold `DM Sans` display type (`8.6vw`), crisp pure `#000000`/`#FFFFFF` hover inversions, a looping 16:9 studio showreel `<video>` (`assets/video/studio-showreel.mp4`), and a 21-work visual exhibition gallery.
- **RHYTHM 3**: Default Dark B&W main theme (`#000000` canvas, `#0D0D0D` cards, `#FFFFFF` ink and primary pills) alternating with a pure `#FFFFFF` footer and an optional Light B&W toggle (`#F5F5F5` canvas, `#FFFFFF` cards, `#000000` ink) inside the floating 3-card menu drawer.
- **MOTION 3**: Fast `000 -> 100` preloader, pointer-reactive monochrome WebGL hero sculpture with click pulse, volumetric silver/white WebGL portal shader tied to scroll progress, animated header waveform toggle, `Play Reel` / `Pause Reel` showreel toggle, dot-expanding monochrome pills, upward-filling reel CTA, sticky 4-stop Showcase Reel and 3-stop Journey accordion (`scroll-snap-type: y proximity`), floating 3-card menu drawer, wheel-stepped modal gallery, and full `prefers-reduced-motion: reduce` / mobile fallbacks.

## Palette & Measured Contrast (`antislop-human/contrast-check.py`)

### Default Dark Black & White Main Theme (`#000000` / `#0D0D0D`)
| Token / Pairing | Foreground | Background | Ratio | Verdict |
| :--- | :--- | :--- | :--- | :--- |
| `white / black` | `#FFFFFF` | `#000000` | `21.00:1` | PASS (AA/AAA) |
| `secondary / card` | `#D1D1D1` | `#0D0D0D` | `12.73:1` | PASS (AA/AAA) |
| `muted / card` | `#9E9E9E` | `#0D0D0D` | `7.25:1` | PASS (AA/AAA) |
| `border_ctrl / card` | `#787878` | `#0D0D0D` | `4.40:1` | PASS (Non-text 3:1) |

### Optional Light Black & White Mode (`#F5F5F5` / `#FFFFFF`)
| Token / Pairing | Foreground | Background | Ratio | Verdict |
| :--- | :--- | :--- | :--- | :--- |
| `black / white` | `#000000` | `#FFFFFF` | `21.00:1` | PASS (AA/AAA) |
| `secondary / base` | `#383838` | `#F5F5F5` | `10.76:1` | PASS (AA/AAA) |
| `muted / base` | `#595959` | `#F5F5F5` | `6.42:1` | PASS (AA) |
| `border_ctrl / white` | `#6E6E6E` | `#FFFFFF` | `5.10:1` | PASS (AA / Non-text) |

## Decision Log (`R-31` One-Line Reasons)
- **Visual Direction (`R-30` overrides)**: User requested `https://lusion.co/` structure, replacement of the flat `#directory` text ledger with visual project previews, a looping showreel `<video>` in `#showcase`, and a pure Black & White main theme. Zero blue, violet, lime, or navy-grey UI chrome tints remain (`BLUE_COLOR_MATCHES=0`).
- **Typography**: `DM Sans` (`400/500/700`) provides the clean geometric Neo-Grotesque voice, paired with `IBM Plex Mono` (`400/500`, `tabular-nums`) for technical tags, CAD specs, and registration readouts.
- **WebGL Without Bloat**: Hand-authored raw WebGL1 GLSL ES 1.0 SDF raymarching (`LusionHeroCanvas`) and volumetric portal (`LusionPortalCanvas`) shaders render in pure monochrome silver, white, and obsidian (`0` `three-*.js` chunks), pause automatically when offscreen, expose a header waveform pause toggle (`R-39`), and degrade cleanly to monochrome CSS gradients if WebGL is unavailable.
- **16:9 Studio Showreel Video**: FFmpeg-encoded H.264 `1280x720` `30fps` `yuv420p` `+faststart` muted looping showreel (`13.8s`, `1.39 MB`) combining KeyShot hardware renders (`Various Bike Trailer`, `LEGO Space V`) and real demo footage (`Vela Browser`, `CrossMac`, `CamUP`) with an accessible `Pause Reel` / `Play Reel` control placed cleanly below the video frame.
- **21-Work Visual Exhibition Gallery**: All 21 works inside `#directory` display as a responsive `3 -> 2 -> 1` column studio card gallery pairing the 5 industrial hero renders, 3 flagship `2:1` banners, and 13 freshly captured `1280x800` live `*.pages.dev` WebP previews (`assets/previews/*.webp`).
- **Universal Zero-Crop Content Fit**: Every content `<img>` and `<video>` uses `object-fit: contain` so no software banner, live site screenshot, or CAD sheet ever clips text or edges (`COVER_MATCHES=0`).
- **Privacy & Copy Hygiene**: Zero phone numbers, personal emails, addresses, student IDs, QR codes, em dashes, en dashes, or decorative emojis.
