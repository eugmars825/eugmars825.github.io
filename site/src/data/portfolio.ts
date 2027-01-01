export type SoftwareCategory = "Web PWAs" | "Desktop Apps" | "CLI & Security" | "Antigravity Plugins";

export interface SoftwareProject {
  id: string;
  name: string;
  category: SoftwareCategory;
  group: 0 | 1 | 2 | 3;
  desc: string;
  siteUrl: string;
  repoUrl: string;
  lang: string;
  license: string;
  previewSrc: string;
  previewAlt: string;
  previewWidth: number;
  previewHeight: number;
  flagshipRole?: "lead" | "secondary" | "pwa";
}

export interface GalleryPlate {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface IndustrialWork {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  year: string;
  context: string;
  summary: string;
  brief: string;
  materials: string;
  dimensions: string;
  highlights: string[];
  plates: GalleryPlate[];
  layoutSpan: "lead" | "half";
}

export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  points: string[];
}

export interface EducationItem {
  degree: string;
  school: string;
  period: string;
}

export interface SkillGroup {
  label: string;
  items: string;
}

export const SOFTWARE_PROJECTS: SoftwareProject[] = [
  {
    id: "vela-browser",
    name: "Vela Browser",
    category: "Desktop Apps",
    group: 1,
    lang: "Rust",
    license: "MITNC-1.0",
    flagshipRole: "lead",
    previewSrc: "./media/flagships/vela-preview.webp",
    previewAlt: "Vela Browser promo banner showing Dust Slant UI and live Chrome Core and Gecko switching",
    previewWidth: 1280,
    previewHeight: 640,
    desc: "Arc-style low-RAM cross-platform browser with live Chrome Core and Gecko switching (uses the Mozilla Firefox browser), Dust Slant default UI, optional native Win11 and macOS glass, and 12-browser migration.",
    siteUrl: "https://velabrowser.pages.dev/",
    repoUrl: "https://github.com/eugmars825/vela-browser",
  },
  {
    id: "crossmac",
    name: "CrossMac",
    category: "Desktop Apps",
    group: 1,
    lang: "C++",
    license: "MIT",
    flagshipRole: "secondary",
    previewSrc: "./media/flagships/crossmac-preview.webp",
    previewAlt: "CrossMac Windows 11 desktop banner showing Mode 1 Zero-VM native bottles and Mode 2 built-in macOS engine",
    previewWidth: 1280,
    previewHeight: 640,
    desc: "Run Mac .dmg and .zip apps on Windows 10/11: Zero-VM native bottles for compatible apps, plus an optional 1-click macOS engine for Swift, AppKit, and Metal apps.",
    siteUrl: "https://crossmac.pages.dev/",
    repoUrl: "https://github.com/eugmars825/crossmac",
  },
  {
    id: "CamUP",
    name: "CamUP",
    category: "Desktop Apps",
    group: 1,
    lang: "Python",
    license: "MITNC-1.0",
    flagshipRole: "secondary",
    previewSrc: "./media/flagships/camup-preview.webp",
    previewAlt: "CamUP v0.4.0 desktop backup console banner showing automatic USB camera ingest and cloud fan-out",
    previewWidth: 1280,
    previewHeight: 640,
    desc: "Automatic Windows and macOS USB and cloud backup for Insta360, GoPro, DJI, Sony M4ROOT, and DCIM cameras to Google Drive, rclone clouds, and NAS.",
    siteUrl: "https://camup-app.pages.dev/",
    repoUrl: "https://github.com/eugmars825/CamUP",
  },
  {
    id: "transit-eta",
    name: "Transit ETA",
    category: "Web PWAs",
    group: 0,
    lang: "TypeScript",
    license: "MITNC-1.0",
    flagshipRole: "pwa",
    previewSrc: "./media/previews/transit-eta.webp",
    previewAlt: "Transit ETA live web PWA showing multi-city public transport arrivals and journey planner interface",
    previewWidth: 1280,
    previewHeight: 800,
    desc: "Live bus, minibus, rail, tram, and ferry ETAs with a journey planner across Hong Kong and six more cities.",
    siteUrl: "https://transit-eta.pages.dev/",
    repoUrl: "https://github.com/eugmars825/transit-eta",
  },
  {
    id: "cinema-preview-hk",
    name: "Cinema Preview HK",
    category: "Web PWAs",
    group: 0,
    lang: "TypeScript",
    license: "MITNC-1.0",
    flagshipRole: "pwa",
    previewSrc: "./media/previews/cinema-preview-hk.webp",
    previewAlt: "Cinema Preview HK web app showing Hong Kong cinema venue directory and 3D seat sightline previewer",
    previewWidth: 1280,
    previewHeight: 800,
    desc: "3D cinema seat sightlines and trailer previews covering 51 Hong Kong venues and 267 houses.",
    siteUrl: "https://cinema-preview-hk.pages.dev/",
    repoUrl: "https://github.com/eugmars825/cinema-preview-hk",
  },
  {
    id: "STILL",
    name: "STILL",
    category: "Web PWAs",
    group: 0,
    lang: "TypeScript",
    license: "MITNC-1.0",
    flagshipRole: "pwa",
    previewSrc: "./media/previews/still.webp",
    previewAlt: "STILL midnight Y2K bedside sleep-audio console PWA landing preview",
    previewWidth: 1280,
    previewHeight: 800,
    desc: "A calm midnight Y2K bedside sleep-audio console built as a Web PWA and Capacitor Android APK.",
    siteUrl: "https://still-sleep.pages.dev/",
    repoUrl: "https://github.com/eugmars825/STILL",
  },
  {
    id: "quota-watch-for-ai",
    name: "Quota Watch for AI",
    category: "Desktop Apps",
    group: 1,
    lang: "Rust",
    license: "MITNC-1.0",
    previewSrc: "./media/previews/quota-watch-for-ai.webp",
    previewAlt: "Quota Watch for AI website showing native Rust desktop quota monitor and taskbar bar features",
    previewWidth: 1280,
    previewHeight: 800,
    desc: "Native Rust desktop AI quota monitor with 26 built-in provider profiles, offline log scanning, and a Windows 11 taskbar bar.",
    siteUrl: "https://quota-watch-for-ai.pages.dev/",
    repoUrl: "https://github.com/eugmars825/quota-watch-for-ai",
  },
  {
    id: "agent-usage-monitor",
    name: "Agent Usage Monitor",
    category: "Desktop Apps",
    group: 1,
    lang: "Python",
    license: "MITNC-1.0",
    previewSrc: "./media/previews/agent-usage-monitor.webp",
    previewAlt: "Agent Usage Monitor website preview showing Windows 11 sheer-glass taskbar bar and side notch monitor",
    previewWidth: 1280,
    previewHeight: 800,
    desc: "Windows 11 sheer-glass taskbar bar, side notch, and tray monitor for AI coding agent usage and quota limits.",
    siteUrl: "https://agent-usage-monitor.pages.dev/",
    repoUrl: "https://github.com/eugmars825/agent-usage-monitor",
  },
  {
    id: "gemini-app-delegate-win",
    name: "gemini-app-delegate-win",
    category: "CLI & Security",
    group: 2,
    lang: "Python",
    license: "MITNC-1.0 / MIT",
    previewSrc: "./media/previews/gemini-app-delegate-win.webp",
    previewAlt: "gemini-app-delegate-win site preview showing Windows and macOS CLI and MCP server for Gemini desktop app",
    previewWidth: 1280,
    previewHeight: 800,
    desc: "Windows & macOS CLI, stdio MCP server, and Antigravity quota-fallback plugin driving the native Gemini desktop app.",
    siteUrl: "https://gemini-app-delegate-win.pages.dev/",
    repoUrl: "https://github.com/eugmars825/gemini-app-delegate-win",
  },
  {
    id: "anthropic-block",
    name: "Anthropic Block Kit",
    category: "CLI & Security",
    group: 2,
    lang: "Python",
    license: "MITNC-1.0",
    previewSrc: "./media/previews/anthropic-block.webp",
    previewAlt: "Anthropic Block Kit site preview displaying weekly firewall, WAF, and robots.txt rules",
    previewWidth: 1280,
    previewHeight: 800,
    desc: "robots.txt, meta tags, Cloudflare WAF expressions, and nftables rules generated weekly from published Anthropic network records.",
    siteUrl: "https://anthropic-block.pages.dev/",
    repoUrl: "https://github.com/eugmars825/anthropic-block",
  },
  {
    id: "agy-uxdsf",
    name: "UXdsf",
    category: "Antigravity Plugins",
    group: 3,
    lang: "TypeScript",
    license: "MITNC-1.0",
    previewSrc: "./media/previews/agy-uxdsf.webp",
    previewAlt: "UXdsf Studio plugin site preview highlighting 23 Antigravity design and UX commands",
    previewWidth: 1280,
    previewHeight: 800,
    desc: "Unified Antigravity Design & UX Studio plugin: 1 /uxdsf auto-planner plus 22 /uxdsf-* commands for web, admin dashboards, Windows 11 and macOS desktop apps, OKLCH color, shaders, Emil motion, and viewport QA.",
    siteUrl: "https://agy-uxdsf.pages.dev/",
    repoUrl: "https://github.com/eugmars825/agy-uxdsf",
  },
  {
    id: "agy-neon-crew",
    name: "NeonCrew",
    category: "Antigravity Plugins",
    group: 3,
    lang: "Python",
    license: "MITNC-1.0",
    previewSrc: "./media/previews/agy-neon-crew.webp",
    previewAlt: "NeonCrew site preview showing the 8-agent software delivery workflow plugin",
    previewWidth: 1280,
    previewHeight: 800,
    desc: "8-agent software delivery team coordinating research, design, code, review, QA, deploy prep, releases, and monitoring (/neon-crew).",
    siteUrl: "https://agy-neon-crew.pages.dev/",
    repoUrl: "https://github.com/eugmars825/agy-neon-crew",
  },
  {
    id: "agy-ux-designer",
    name: "UX Designer",
    category: "Antigravity Plugins",
    group: 3,
    lang: "PowerShell",
    license: "MITNC-1.0",
    previewSrc: "./media/previews/agy-ux-designer.webp",
    previewAlt: "UX Designer plugin site preview detailing semantic 60-30-10 color hierarchy and motion craft",
    previewWidth: 1280,
    previewHeight: 800,
    desc: "Skill and model-decision rule enforcing semantic 60-30-10 color hierarchy and 60fps micro-interaction craft (/ux-designer).",
    siteUrl: "https://agy-ux-designer.pages.dev/",
    repoUrl: "https://github.com/eugmars825/agy-ux-designer",
  },
  {
    id: "agy-design-systems",
    name: "Big Tech Design Systems",
    category: "Antigravity Plugins",
    group: 3,
    lang: "PowerShell",
    license: "MITNC-1.0",
    previewSrc: "./media/previews/agy-design-systems.webp",
    previewAlt: "Big Tech Design Systems plugin site preview listing Apple HIG, Material 3, Fluent 2, Carbon, Atlassian, and Ant Design",
    previewWidth: 1280,
    previewHeight: 800,
    desc: "Six official layout and spacing specifications (Apple HIG, Material 3, Fluent 2, Carbon, Atlassian, Ant Design) as /ds-* commands.",
    siteUrl: "https://agy-design-systems.pages.dev/",
    repoUrl: "https://github.com/eugmars825/agy-design-systems",
  },
  {
    id: "agy-motion-design-kit",
    name: "Motion Design Kit",
    category: "Antigravity Plugins",
    group: 3,
    lang: "PowerShell",
    license: "MITNC-1.0",
    previewSrc: "./media/previews/agy-motion-design-kit.webp",
    previewAlt: "Motion Design Kit plugin site preview showcasing 15 motion engines routed into 5 slash commands",
    previewWidth: 1280,
    previewHeight: 800,
    desc: "15 open-source motion design engines routed into 5 focused /md-* slash commands covering web, Canvas/SVG, video, and Blender 3D.",
    siteUrl: "https://agy-motion-design-kit.pages.dev/",
    repoUrl: "https://github.com/eugmars825/agy-motion-design-kit",
  },
  {
    id: "agy-ux-toolkit",
    name: "UX Toolkit",
    category: "Antigravity Plugins",
    group: 3,
    lang: "PowerShell",
    license: "MITNC-1.0",
    previewSrc: "./media/previews/agy-ux-toolkit.webp",
    previewAlt: "UX Toolkit plugin site preview featuring 35mm cinema film-grade gradients and React UI primitives",
    previewWidth: 1280,
    previewHeight: 800,
    desc: "10 verified 35mm cinema film-grade gradients (40 hex stops) and 10 production React UI primitives as 5 /ux-* commands.",
    siteUrl: "https://agy-ux-toolkit.pages.dev/",
    repoUrl: "https://github.com/eugmars825/agy-ux-toolkit",
  },
];

export const INDUSTRIAL_WORKS: IndustrialWork[] = [
  {
    id: "envy-v2",
    index: "01",
    title: "Envy V2",
    subtitle: "Dual-Screen Mobile Gaming Controller Case",
    year: "2021",
    context: "HKDI Product Design",
    summary: "Clamshell mobile controller engineered for transit commuters, pairing a 360-degree hinge, foldable grips, and a secondary companion screen.",
    brief: "Designed for players experiencing hand and neck strain during mobile gaming on public transport, fitting iPhone 12 Pro and Xperia 1 III form factors inside a pocketable clamshell shell.",
    materials: "Matte black 1023 Carbon Steel sheet frame concept, polyurethane foldable grip, glass outer shell (70% opacity tint), crimson accents",
    dimensions: "173.56 mm width, 72.38 mm top lid, 66.12 mm bottom deck, 7.82 mm half-shell thickness",
    highlights: [
      "360-degree hinge switching between Phone View, clamshell Console View, and Flat View.",
      "Easy Connect via MagSafe with detachable Qi wireless charging ring plus USB Type-C.",
      "Dot View outer display with breathing status light for battery, calls, and media.",
      "12-screen companion UI covering Discord, maps, chat, and input routing.",
    ],
    layoutSpan: "lead",
    plates: [
      {
        src: "./media/portfolio/envy-hero.webp",
        alt: "Envy V2 mobile gaming controller case hero board showing matte black clamshell render and transit commuter sketches",
        caption: "Hero presentation board: Z ENVY clamshell silhouette with outer dot-matrix display and transit use sketches.",
        width: 1191,
        height: 842,
      },
      {
        src: "./media/portfolio/envy-studio.webp",
        alt: "Studio 3D render of closed matte-grey Envy controller case with crimson accent under concrete overpass",
        caption: "KeyShot architectural studio study of the closed controller profile and rear emblem.",
        width: 677,
        height: 536,
      },
      {
        src: "./media/portfolio/envy-drawing.webp",
        alt: "SolidWorks orthographic engineering control drawing of Envy V2 with 3D isometric preview and millimeter dimensions",
        caption: "SolidWorks orthographic control drawing detailing hinge geometry and envelope dimensions (173.56 mm width).",
        width: 1191,
        height: 842,
      },
      {
        src: "./media/portfolio/envy-ui.webp",
        alt: "Grid of 12 mobile gaming companion UI screens for Joy Duo including profile, chat, maps, and input manager",
        caption: "Secondary companion display interface (Joy Duo): profile, Discord, input/output routing, and maps.",
        width: 1172,
        height: 654,
      },
    ],
  },
  {
    id: "bike-trailer",
    index: "02",
    title: "Various Bike Trailer & Chuck Box",
    subtitle: "Modular Waterproof Cycle-Camping Station",
    year: "2022",
    context: "Birmingham City University BA (Hons)",
    summary: "A closed 40-litre waterproof bike trailer with a quick-detach hitch under 10 seconds, fold-out dining table, and top-mounted Chuck Box kitchen.",
    brief: "Created to attach to any standard bicycle in under 10 seconds, carry up to 40 kg across organized internal racks, transform into a stable outdoor dining surface, and link side-by-side with a second unit.",
    materials: "Perforated aluminum/composite pegboard interior, matte-coated shell in four editions (Tree, Black/Red, Wood, Leaves)",
    dimensions: "40 L storage, 40 kg max load, 700 x 600 mm folding table, 600 x 300 mm Chuck Box",
    highlights: [
      "U-con & O-con articulated link clamp attaches or releases in under 10 seconds.",
      "40 L weatherproof interior with perforated shelving for stoves, gas, tent, and cookware.",
      "Top-mounted Chuck Box relocates seasoning slots away from direct stove heat.",
      "Rear panel unfolds into a 700 x 600 mm table; dual trailers link for group dining.",
    ],
    layoutSpan: "half",
    plates: [
      {
        src: "./media/portfolio/trailer-hero.webp",
        alt: "KeyShot render of four colorway editions of the Various bike camping trailer on a forest gravel trail",
        caption: "Four colorway editions rendered in KeyShot on a forest trail environment.",
        width: 1191,
        height: 671,
      },
      {
        src: "./media/portfolio/trailer-detail.webp",
        alt: "Physical scale model of bicycle hitched to green-sided cargo trailer on a wooden studio desk",
        caption: "Physical studio scale model testing trailer clearance, wheel track, and hitch stance.",
        width: 823,
        height: 578,
      },
    ],
  },
  {
    id: "space-bin",
    index: "03",
    title: "Space Bin",
    subtitle: "IoT Four-Zone Recycling Bin & Companion App",
    year: "2020",
    context: "Product & IoT Systems Study",
    summary: "Four-compartment recycling system with gesture selection, built-in compaction, and dual citizen and cleaner mobile workflows.",
    brief: "Addressed three everyday recycling bottlenecks: no alert when full or missing a bag, tight home recycling footprint, and difficulty tracking household waste while traveling.",
    materials: "Faceted matte-grey outer housing, color-coded inner tanks (glass, paper, plastic, general), LED status bar",
    dimensions: "4 equal internal compartments with integrated bag cutter and 70%-fill compactor",
    highlights: [
      "ToF gesture control selects glass, paper, plastic, or general waste hands-free with IR lid.",
      "Built-in compactor compresses recyclables automatically at 70% fill or remotely via app.",
      "Breathing LED status bar signals clean (green), warning (yellow), or full (red).",
      "Dual UI flow: citizen fill tracking and rewards plus cleaner route map and AR guide.",
    ],
    layoutSpan: "half",
    plates: [
      {
        src: "./media/portfolio/spacebin-hero.webp",
        alt: "Space Bin concept presentation board showing faceted grey 4-zone recycling bin, ToF gesture callouts, and mobile UI",
        caption: "Hardware architecture board detailing the 4 inner tanks, ToF gesture inputs, and LED feedback.",
        width: 1191,
        height: 842,
      },
      {
        src: "./media/portfolio/spacebin-app.webp",
        alt: "Mobile UI flow board showing For citizens and For cleaner screens including fill feed, rewards, map, and AR guide",
        caption: "Dual companion app UI covering fill-level tracking, tap rewards, map navigation, and AR finder.",
        width: 1191,
        height: 842,
      },
    ],
  },
  {
    id: "seat-shower",
    index: "04",
    title: "Seat Shower",
    subtitle: "Water-Saving Accessible Shower System",
    year: "2019",
    context: "Water-Efficient Showerhead Finalist",
    summary: "Wall-mounted shower housing combining a 5-liter flow limiter, OLED timer/temperature display, fold-down safety seat, and 2-in-1 dispenser.",
    brief: "Designed to encourage shorter, lower-flow daily showers while improving seated comfort, ergonomics, and integrated soap access in compact bathrooms.",
    materials: "Brushed metallic wall unit, moisture-resistant timber accent bar, OLED feedback strip",
    dimensions: "5-liter flow cap with integrated fold-down seat and pull-out handheld wand",
    highlights: [
      "5-liter flow limit paired with color-coded OLED countdown (10m green, 5m yellow, 1m red).",
      "Retractable fold-down seat built into the vertical brushed aluminum column.",
      "Push-bar 2-in-1 shampoo dispenser integrated beside the handheld wand holster.",
      "Built-in speaker paired with mobile audio playback controls.",
    ],
    layoutSpan: "half",
    plates: [
      {
        src: "./media/portfolio/shower-hero.webp",
        alt: "Seat Shower concept board showing wall-mounted unit in bathroom with OLED timer and 5-liter flow limiter callout",
        caption: "Primary bathroom integration study with OLED temperature/timer cues and 5-liter limit.",
        width: 1190,
        height: 842,
      },
      {
        src: "./media/portfolio/shower-detail.webp",
        alt: "Seat Shower feature board highlighting foldable safety seat, integrated speaker, and 3-step shampoo dispenser",
        caption: "Detail breakdown of the fold-down seat, audio controls, and push-bar soap dispenser.",
        width: 1190,
        height: 842,
      },
    ],
  },
  {
    id: "space-v",
    index: "05",
    title: "LEGO Space V (79130)",
    subtitle: "SolidWorks Multi-Part Assembly & KeyShot Surfacing",
    year: "2021",
    context: "CAD Modeling & Visualization (CSWA)",
    summary: "Multi-part ABS assembly modeled in SolidWorks with full exploded bill of materials and rendered in KeyShot on a sunset coastal sand HDRI.",
    brief: "Surfacing, mechanical assembly, and photoreal material study replicating multi-part brick tolerances, translucent polycarbonate panels, and tire tread geometry.",
    materials: "ABS structural components, translucent red canopy material, elastomer tire compound",
    dimensions: "26-item SolidWorks exploded BOM assembly (Scale 1:2, A1 drawing)",
    highlights: [
      "26-line Bill of Materials covering main chassis, sub-assemblies, hinges, doors, and 4 wheels.",
      "Calibrated translucent red canopy and matte micro-textured ABS shaders in KeyShot.",
      "Full coastal sand HDRI lighting and camera depth-of-field pass.",
    ],
    layoutSpan: "half",
    plates: [
      {
        src: "./media/portfolio/spacev-hero.webp",
        alt: "KeyShot 3D render of red and dark grey LEGO Space V Mars rover on coastal sand at sunset",
        caption: "Final KeyShot render on sunset coastal sand HDRI demonstrating ABS and translucent canopy shaders.",
        width: 1191,
        height: 839,
      },
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Flight Operations Officer",
    org: "SATS HK",
    period: "01/2026 - 04/2026",
    points: [
      "Managed and verified critical pre-flight documentation to maintain compliance before aircraft departure.",
      "Resolved ad-hoc operational contingencies and schedule shifts with crews and ground partners.",
    ],
  },
  {
    role: "Technical Support Assistant",
    org: "Speedy",
    period: "01/2022 - 11/2025",
    points: [
      "Administered MDM security provisioning, app deployment, and fleet inventory for school iPad rollouts.",
      "Led event AV production (photography, filming, live streaming) and built internal AI workflow tooling.",
    ],
  },
  {
    role: "UX/UI Product Designer (Part-Time)",
    org: "Flyday",
    period: "04/2020 - 05/2022",
    points: [
      "Designed consumer web interfaces, user journeys, checkout flows, and unboxing strategies for travel and shopping.",
      "Delivered wireframes and 3D product renders using Figma, Adobe Creative Suite, and KeyShot.",
    ],
  },
  {
    role: "Product Designer (Summer Intern)",
    org: "Enable Foundation",
    period: "07/2020 - 08/2020",
    points: [
      "Ran ethnographic user research supporting elderly individuals with dementia.",
      "Built rapid sketches and handmade physical concept models to validate ergonomics and accessibility.",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "BA (Hons) in Product and Furniture Design",
    school: "Birmingham City University",
    period: "09/2021 - 06/2022",
  },
  {
    degree: "Higher Diploma in Product Design",
    school: "Hong Kong Design Institute (HKDI)",
    period: "09/2019 - 06/2021",
  },
  {
    degree: "Foundation Diploma of Design",
    school: "IVE (Kwun Tong)",
    period: "09/2018 - 06/2019",
  },
];

export const CREDENTIALS: string[] = [
  "Certified SolidWorks Associate (CSWA) Academic Exam Pass, 2021",
  "Finalist, Innovative Water Efficient Showerhead Design Competition, 2019",
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: "Industrial & Product Design",
    items: "UX/UI Design, Wireframing, Industrial Design, 3D CAD Modeling, Handmade Prototyping, Sketching",
  },
  {
    label: "CAD, Visual & Engineering Tools",
    items: "SolidWorks, KeyShot, Figma, Adobe Creative Suite (Photoshop, Illustrator, Premiere), Affinity Suite, Rust, TypeScript, Python",
  },
  {
    label: "Operations & Systems",
    items: "Mobile Device Management (MDM), Workflow Automation, Flight Documentation, Live AV & Photography Production",
  },
];

export interface ReelPlate {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ReelAct {
  id: string;
  num: string;
  eyebrow: string;
  headline: string;
  accent: string;
  copy: string;
  specTag: string;
  actionLabel: string;
  actionType: "modal" | "external" | "anchor";
  actionTarget: string;
  primaryPlate: ReelPlate;
  secondaryPlate: ReelPlate;
}

export const REEL_ACTS: ReelAct[] = [
  {
    id: "cad-to-studio",
    num: "01",
    eyebrow: "01 / SOLIDWORKS TO STUDIO",
    headline: "SOLIDWORKS TO STUDIO",
    accent: "KeyShot Surfacing",
    copy: "Multi-part mechanical assemblies, 173.56 mm controller envelopes, 40 L weatherproof cargo geometry, and calibrated ABS shaders rendered straight from native CAD.",
    specTag: "173.56 MM | 26-PART BOM",
    actionLabel: "Inspect Envy V2",
    actionType: "modal",
    actionTarget: "envy-v2",
    primaryPlate: {
      src: "./media/portfolio/envy-drawing.webp",
      alt: "SolidWorks orthographic engineering control drawing of Envy V2 with 3D isometric preview and millimeter dimensions",
      width: 1191,
      height: 842,
    },
    secondaryPlate: {
      src: "./media/portfolio/spacev-hero.webp",
      alt: "KeyShot 3D render of red and dark grey LEGO Space V Mars rover on coastal sand at sunset",
      width: 1191,
      height: 839,
    },
  },
  {
    id: "native-desktop",
    num: "02",
    eyebrow: "02 / NATIVE DESKTOP SPEED",
    headline: "NATIVE DESKTOP SPEED",
    accent: "Rust, C++ & Python",
    copy: "Dual-engine browsing with live Chrome Core and Gecko switching, Zero-VM macOS app bottles on Windows 10/11, and automated USB camera ingest consoles.",
    specTag: "5 DESKTOP APPS | LIVE SITES",
    actionLabel: "Open Vela Browser",
    actionType: "external",
    actionTarget: "https://velabrowser.pages.dev/",
    primaryPlate: {
      src: "./media/flagships/vela-preview.webp",
      alt: "Vela Browser promo banner showing Dust Slant UI and live Chrome Core and Gecko switching",
      width: 1280,
      height: 640,
    },
    secondaryPlate: {
      src: "./media/flagships/crossmac-preview.webp",
      alt: "CrossMac Windows 11 desktop banner showing Mode 1 Zero-VM native bottles and Mode 2 built-in macOS engine",
      width: 1280,
      height: 640,
    },
  },
  {
    id: "daily-web-tools",
    num: "03",
    eyebrow: "03 / BUILT FOR EVERY DAY",
    headline: "BUILT FOR EVERY DAY",
    accent: "Offline-First PWAs",
    copy: "Live transit ETAs across Hong Kong and six more cities, 3D seat sightlines across 51 cinema venues, and bedside sleep audio tuned for instant mobile launch.",
    specTag: "3 LIVE PWAS | 51 HK CINEMAS",
    actionLabel: "Jump to Software Flagships",
    actionType: "anchor",
    actionTarget: "#flagships",
    primaryPlate: {
      src: "./media/flagships/camup-preview.webp",
      alt: "CamUP v0.4.0 desktop backup console banner showing automatic USB camera ingest and cloud fan-out",
      width: 1280,
      height: 640,
    },
    secondaryPlate: {
      src: "./media/portfolio/trailer-detail.webp",
      alt: "Physical scale model of bicycle hitched to green-sided cargo trailer on a wooden studio desk",
      width: 823,
      height: 578,
    },
  },
];

export interface CraftAccordionItem {
  id: "hardware" | "desktop" | "systems";
  index: string;
  title: string;
  metric: string;
  body: string;
  actionLabel: string;
  actionType: "modal" | "external" | "anchor";
  actionTarget: string;
  plate: ReelPlate;
}

export const CRAFT_ACCORDION: CraftAccordionItem[] = [
  {
    id: "hardware",
    index: "01",
    title: "HARDWARE CAD",
    metric: "173.56 MM / 40 L",
    body: "From HKDI and Birmingham City University briefs through SolidWorks assemblies, KeyShot surfacing, orthographic control drawings, and physical scale models built for real ergonomics.",
    actionLabel: "Inspect Bike Trailer",
    actionType: "modal",
    actionTarget: "bike-trailer",
    plate: {
      src: "./media/portfolio/envy-drawing.webp",
      alt: "SolidWorks orthographic engineering control drawing of Envy V2 with millimeter dimensions",
      width: 1191,
      height: 842,
    },
  },
  {
    id: "desktop",
    index: "02",
    title: "DESKTOP TOOLS",
    metric: "RUST / C++ / PYTHON",
    body: "Low-RAM cross-platform browsers, Zero-VM macOS app wrappers on Windows, sheer-glass AI quota monitors, and automated USB camera ingest apps built to run locally without bloat.",
    actionLabel: "Open CrossMac",
    actionType: "external",
    actionTarget: "https://crossmac.pages.dev/",
    plate: {
      src: "./media/flagships/crossmac-preview.webp",
      alt: "CrossMac Windows 11 desktop banner showing Zero-VM native bottles and built-in macOS engine",
      width: 1280,
      height: 640,
    },
  },
  {
    id: "systems",
    index: "03",
    title: "SYSTEMS & PLUGINS",
    metric: "16 SITES / 6 PLUGINS",
    body: "Antigravity design, typography, and motion plugin kits, weekly generated crawler-block firewall rules, and 16 standalone live sites wired with full source code and offline resilience.",
    actionLabel: "Browse All 21 Works",
    actionType: "anchor",
    actionTarget: "#directory",
    plate: {
      src: "./media/portfolio/trailer-detail.webp",
      alt: "Physical scale model of bicycle hitched to green-sided cargo trailer on a wooden studio desk",
      width: 823,
      height: 578,
    },
  },
];

export type FilterCategoryId =
  | "all"
  | "industrial"
  | "Desktop Apps"
  | "Web PWAs"
  | "CLI & Security"
  | "Antigravity Plugins";

export interface SpecPillItem {
  label: string;
  filterId: FilterCategoryId;
  query: string;
  shape: "pill" | "circle";
  tilt: number;
}

export const SPEC_PILLS: SpecPillItem[] = [
  { label: "SolidWorks", filterId: "industrial", query: "", shape: "pill", tilt: -3 },
  { label: "KeyShot", filterId: "industrial", query: "", shape: "pill", tilt: 2.5 },
  { label: "Rust", filterId: "all", query: "Rust", shape: "pill", tilt: -1.5 },
  { label: "TypeScript", filterId: "all", query: "TypeScript", shape: "pill", tilt: 3 },
  { label: "Python", filterId: "all", query: "Python", shape: "pill", tilt: -2.5 },
  { label: "C++", filterId: "all", query: "C++", shape: "circle", tilt: 4 },
  { label: "PowerShell", filterId: "all", query: "PowerShell", shape: "pill", tilt: -2 },
  { label: "Web PWAs", filterId: "Web PWAs", query: "", shape: "pill", tilt: 2 },
  { label: "Desktop Apps", filterId: "Desktop Apps", query: "", shape: "pill", tilt: -3.5 },
  { label: "Plugins", filterId: "Antigravity Plugins", query: "", shape: "pill", tilt: 1.5 },
  { label: "Security", filterId: "CLI & Security", query: "", shape: "pill", tilt: -1.5 },
  { label: "HKDI", filterId: "industrial", query: "HKDI", shape: "circle", tilt: 3.5 },
  { label: "BCU", filterId: "industrial", query: "Birmingham", shape: "circle", tilt: -4 },
  { label: "CSWA", filterId: "industrial", query: "CSWA", shape: "circle", tilt: 2.5 },
];
