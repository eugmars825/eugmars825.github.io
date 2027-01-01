import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  ArrowRightIcon,
  ArrowUpIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  MinusIcon,
  PlusIcon,
} from "./components/Icons";
import { LusionHeroCanvas, LusionPortalCanvas, WaveCanvas } from "./components/LusionWebGL";
import {
  CRAFT_ACCORDION,
  CREDENTIALS,
  CraftAccordionItem,
  EDUCATION,
  EXPERIENCE,
  FilterCategoryId,
  INDUSTRIAL_WORKS,
  IndustrialWork,
  SKILL_GROUPS,
  SOFTWARE_PROJECTS,
  SPEC_PILLS,
  SpecPillItem,
} from "./data/portfolio";

type Theme = "light" | "dark";

const spring = { type: "spring" as const, stiffness: 440, damping: 36, mass: 0.8 };
const easeOut = [0.22, 1, 0.36, 1] as const;

interface ShowcaseSpecimen {
  id: string;
  num: string;
  label: string;
  title: string;
  summary: string;
  meta: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  kind: "industrial" | "software";
  workId?: string;
  href?: string;
}

const SHOWCASE_SPECIMENS: ShowcaseSpecimen[] = [
  {
    id: "trailer",
    num: "01",
    label: "Bike Trailer",
    title: "Various Bike Trailer",
    summary: "40 L waterproof cycle-camping trailer with sub-10-second hitch and fold-out table.",
    meta: "INDUSTRIAL DESIGN · 2022 · BCU",
    src: "./media/portfolio/trailer-hero.webp",
    alt: "KeyShot render of four colorway editions of the Various bike camping trailer on a forest trail",
    width: 1191,
    height: 671,
    kind: "industrial",
    workId: "bike-trailer",
  },
  {
    id: "envy",
    num: "02",
    label: "Envy V2",
    title: "Envy V2",
    summary: "360-degree clamshell mobile controller engineered for transit commuters with secondary screen.",
    meta: "INDUSTRIAL DESIGN · 2021 · HKDI",
    src: "./media/portfolio/envy-hero.webp",
    alt: "Envy V2 mobile gaming controller case hero board showing matte black clamshell render and transit commuter sketches",
    width: 1191,
    height: 842,
    kind: "industrial",
    workId: "envy-v2",
  },
  {
    id: "crossmac",
    num: "03",
    label: "CrossMac",
    title: "CrossMac",
    summary: "Run Mac .dmg apps on Windows 10/11 with Zero-VM native bottles and optional 1-click macOS engine.",
    meta: "DESKTOP APP · C++ · LIVE SITE",
    src: "./media/flagships/crossmac-preview.webp",
    alt: "CrossMac Windows 11 desktop banner showing Mode 1 Zero-VM native bottles and Mode 2 built-in macOS engine",
    width: 1280,
    height: 640,
    kind: "software",
    href: "https://crossmac.pages.dev/",
  },
  {
    id: "vela",
    num: "04",
    label: "Vela Browser",
    title: "Vela Browser",
    summary: "Low-RAM Arc-style browser with live Chrome Core and Gecko switching and Dust Slant UI.",
    meta: "DESKTOP APP · RUST · LIVE SITE",
    src: "./media/flagships/vela-preview.webp",
    alt: "Vela Browser promo banner showing Dust Slant UI and live Chrome Core and Gecko switching",
    width: 1280,
    height: 640,
    kind: "software",
    href: "https://velabrowser.pages.dev/",
  },
];

interface FeaturedGridCard {
  id: string;
  tags: string;
  title: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  kind: "industrial" | "software";
  workId?: string;
  href?: string;
}

const FEATURED_CARDS: FeaturedGridCard[] = [
  {
    id: "vela-browser",
    tags: "DESKTOP APP · RUST · LIVE SITE",
    title: "Vela Browser",
    src: "./media/flagships/vela-preview.webp",
    alt: "Vela Browser promo banner showing Dust Slant UI and live Chrome Core and Gecko switching",
    width: 1280,
    height: 640,
    kind: "software",
    href: "https://velabrowser.pages.dev/",
  },
  {
    id: "crossmac",
    tags: "DESKTOP APP · C++ · MIT",
    title: "CrossMac",
    src: "./media/flagships/crossmac-preview.webp",
    alt: "CrossMac Windows 11 desktop banner showing Zero-VM native bottles and built-in macOS engine",
    width: 1280,
    height: 640,
    kind: "software",
    href: "https://crossmac.pages.dev/",
  },
  {
    id: "envy-v2",
    tags: "INDUSTRIAL DESIGN · 2021 · HKDI",
    title: "Envy V2",
    src: "./media/portfolio/envy-hero.webp",
    alt: "Envy V2 mobile gaming controller presentation board",
    width: 1191,
    height: 842,
    kind: "industrial",
    workId: "envy-v2",
  },
  {
    id: "camup",
    tags: "DESKTOP APP · PYTHON · LIVE SITE",
    title: "CamUP",
    src: "./media/flagships/camup-preview.webp",
    alt: "CamUP v0.4.0 desktop backup console banner showing automatic USB camera ingest and cloud fan-out",
    width: 1280,
    height: 640,
    kind: "software",
    href: "https://camup-app.pages.dev/",
  },
  {
    id: "bike-trailer",
    tags: "INDUSTRIAL DESIGN · 2022 · BCU",
    title: "Various Bike Trailer",
    src: "./media/portfolio/trailer-hero.webp",
    alt: "Four colorway editions of the Various bike camping trailer on a forest trail",
    width: 1191,
    height: 671,
    kind: "industrial",
    workId: "bike-trailer",
  },
  {
    id: "space-bin",
    tags: "IOT SYSTEMS · 2020 · 4-ZONE",
    title: "Space Bin",
    src: "./media/portfolio/spacebin-hero.webp",
    alt: "Space Bin concept presentation board showing four-compartment recycling bin",
    width: 1191,
    height: 842,
    kind: "industrial",
    workId: "space-bin",
  },
  {
    id: "seat-shower",
    tags: "PRODUCT DESIGN · 2019 · FINALIST",
    title: "Seat Shower",
    src: "./media/portfolio/shower-hero.webp",
    alt: "Seat Shower bathroom integration study with 5-liter flow limiter and OLED timer",
    width: 1190,
    height: 842,
    kind: "industrial",
    workId: "seat-shower",
  },
  {
    id: "space-v",
    tags: "SOLIDWORKS · KEYSHOT · CSWA",
    title: "LEGO Space V (79130)",
    src: "./media/portfolio/spacev-hero.webp",
    alt: "KeyShot render of red and dark grey LEGO Space V Mars rover on coastal sand at sunset",
    width: 1191,
    height: 839,
    kind: "industrial",
    workId: "space-v",
  },
];

const FILTER_TABS: { id: FilterCategoryId; label: string }[] = [
  { id: "all", label: "All (21)" },
  { id: "industrial", label: "Industrial (5)" },
  { id: "Desktop Apps", label: "Desktop (5)" },
  { id: "Web PWAs", label: "PWAs (3)" },
  { id: "CLI & Security", label: "CLI (2)" },
  { id: "Antigravity Plugins", label: "Plugins (6)" },
];

const QUICK_FILTERS: { id: FilterCategoryId; label: string }[] = [
  { id: "industrial", label: "Industrial (5)" },
  { id: "Desktop Apps", label: "Desktop (5)" },
  { id: "Web PWAs", label: "PWAs (3)" },
  { id: "Antigravity Plugins", label: "Plugins (6)" },
];

type IndexEntry =
  | {
      kind: "software";
      id: string;
      name: string;
      category: string;
      meta: string;
      tagLine: string;
      desc: string;
      previewSrc: string;
      previewAlt: string;
      previewWidth: number;
      previewHeight: number;
      siteUrl: string;
      repoUrl: string;
      group: 0 | 1 | 2 | 3;
    }
  | {
      kind: "industrial";
      id: string;
      name: string;
      category: "industrial";
      meta: string;
      tagLine: string;
      desc: string;
      previewSrc: string;
      previewAlt: string;
      previewWidth: number;
      previewHeight: number;
      work: IndustrialWork;
      group: 4;
    };

const ALL_ENTRIES: IndexEntry[] = [
  ...INDUSTRIAL_WORKS.map<IndexEntry>((w) => ({
    kind: "industrial",
    id: w.id,
    name: w.title,
    category: "industrial",
    meta: `Industrial Design | ${w.year} | ${w.context}`,
    tagLine: `INDUSTRIAL · ${w.year}`,
    desc: w.summary,
    previewSrc: w.plates[0].src,
    previewAlt: w.plates[0].alt,
    previewWidth: w.plates[0].width,
    previewHeight: w.plates[0].height,
    work: w,
    group: 4,
  })),
  ...SOFTWARE_PROJECTS.map<IndexEntry>((p) => ({
    kind: "software",
    id: p.id,
    name: p.name,
    category: p.category,
    meta: `${p.category} | ${p.lang} | ${p.license}`,
    tagLine: `${p.category.toUpperCase()} · ${p.lang.toUpperCase()}`,
    desc: p.desc,
    previewSrc: p.previewSrc,
    previewAlt: p.previewAlt,
    previewWidth: p.previewWidth,
    previewHeight: p.previewHeight,
    siteUrl: p.siteUrl,
    repoUrl: p.repoUrl,
    group: p.group,
  })),
];

function CrosshairRow({ count = 5, className = "" }: { count?: number; className?: string }) {
  return (
    <div className={`crosshair-row${className ? ` ${className}` : ""}`} aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="crosshair-mark">+</span>
      ))}
    </div>
  );
}

export function App() {
  const shouldReduceMotion = useReducedMotion();
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [loadPct, setLoadPct] = useState(0);
  const [theme, setTheme] = useState<Theme>(() =>
    typeof document !== "undefined" && document.documentElement.getAttribute("data-theme") === "light"
      ? "light"
      : "dark"
  );
  const [headerOnDark, setHeaderOnDark] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);
  const [videoPaused, setVideoPaused] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [specimenIdx, setSpecimenIdx] = useState(0);
  const [expandedCraftId, setExpandedCraftId] = useState<CraftAccordionItem["id"]>("hardware");
  const [journeyProg, setJourneyProg] = useState(0);
  const [isStickyScroll, setIsStickyScroll] = useState(false);
  const [filterId, setFilterId] = useState<FilterCategoryId>("all");
  const [query, setQuery] = useState("");
  const [footerQuery, setFooterQuery] = useState("");
  const [activePillLabel, setActivePillLabel] = useState<string | null>(null);
  const [activeWorkId, setActiveWorkId] = useState<string | null>(null);
  const [plateIdx, setPlateIdx] = useState(0);
  const [imgLoadError, setImgLoadError] = useState(false);

  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const reelRef = useRef<HTMLElement>(null);
  const journeyRef = useRef<HTMLElement>(null);
  const directoryRef = useRef<HTMLElement>(null);
  const modalTriggerRef = useRef<HTMLButtonElement | null>(null);
  const modalCloseRef = useRef<HTMLButtonElement>(null);
  const modalImgWrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const wheelLockRef = useRef(0);

  const { scrollYProgress: pageScrollProgress } = useScroll();
  const scrollThumbScale = useTransform(pageScrollProgress, [0, 1], [0.06, 1]);

  const { scrollYProgress: reelProgress } = useScroll({
    target: reelRef,
    offset: ["start 80px", "end end"],
  });

  const { scrollYProgress: journeyProgress } = useScroll({
    target: journeyRef,
    offset: ["start 80px", "end end"],
  });
  const craftVisualRotate = useTransform(journeyProgress, [0, 1], shouldReduceMotion ? [0, 0] : [-2.2, 1.4]);
  const craftVisualY = useTransform(journeyProgress, [0, 1], shouldReduceMotion ? [0, 0] : [14, -14]);

  useMotionValueEvent(reelProgress, "change", (latest) => {
    if (!isStickyScroll) return;
    const nextIdx = latest < 0.25 ? 0 : latest < 0.5 ? 1 : latest < 0.75 ? 2 : 3;
    if (nextIdx !== specimenIdx) setSpecimenIdx(nextIdx);
  });

  useMotionValueEvent(journeyProgress, "change", (latest) => {
    setJourneyProg(latest);
    if (!isStickyScroll) return;
    const nextId: CraftAccordionItem["id"] =
      latest < 0.33 ? "hardware" : latest < 0.67 ? "desktop" : "systems";
    if (nextId !== expandedCraftId) setExpandedCraftId(nextId);
  });

  // Fast Lusion preloader (skipped instantly under prefers-reduced-motion)
  useEffect(() => {
    if (shouldReduceMotion) {
      setLoadPct(100);
      setPreloaderDone(true);
      return undefined;
    }
    const start = performance.now();
    const duration = 420;
    let raf = 0;
    const step = (ts: number) => {
      const p = Math.min(1, (ts - start) / duration);
      setLoadPct(Math.round(p * 100));
      if (p < 1) {
        raf = window.requestAnimationFrame(step);
      } else {
        window.setTimeout(() => setPreloaderDone(true), 120);
      }
    };
    raf = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(raf);
  }, [shouldReduceMotion]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("hub-site-theme", theme);
    } catch {}
  }, [theme]);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const mq = window.matchMedia("(min-height: 520px)");
    const update = () => setIsStickyScroll(mq.matches && !shouldReduceMotion);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [shouldReduceMotion]);

  // Auto-invert fixed header when over dark polarity bands (#journey, #end-section, #bottom-bar)
  useEffect(() => {
    const checkHeaderBg = () => {
      const darkIds = ["journey", "end-section", "bottom-bar"];
      let overDark = false;
      for (const id of darkIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= 76 && r.bottom >= 20) {
          overDark = true;
          break;
        }
      }
      setHeaderOnDark(overDark);
    };
    checkHeaderBg();
    window.addEventListener("scroll", checkHeaderBg, { passive: true });
    window.addEventListener("resize", checkHeaderBg, { passive: true });
    return () => {
      window.removeEventListener("scroll", checkHeaderBg);
      window.removeEventListener("resize", checkHeaderBg);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (activeWorkId) {
          setActiveWorkId(null);
          modalTriggerRef.current?.focus();
        } else if (menuOpen) {
          setMenuOpen(false);
          menuBtnRef.current?.focus();
        }
      } else if (activeWork) {
        if (e.key === "ArrowRight" && activeWork.plates.length > 1) {
          setImgLoadError(false);
          setPlateIdx((i) => (i + 1) % activeWork.plates.length);
        } else if (e.key === "ArrowLeft" && activeWork.plates.length > 1) {
          setImgLoadError(false);
          setPlateIdx((i) => (i - 1 + activeWork.plates.length) % activeWork.plates.length);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeWorkId, menuOpen]);

  const activeWork = activeWorkId
    ? INDUSTRIAL_WORKS.find((w) => w.id === activeWorkId) ?? null
    : null;
  const activePlate = activeWork ? activeWork.plates[plateIdx] ?? activeWork.plates[0] : null;
  const activeSpecimen = SHOWCASE_SPECIMENS[specimenIdx] ?? SHOWCASE_SPECIMENS[0];
  const activeCraftIdx = Math.max(
    0,
    CRAFT_ACCORDION.findIndex((item) => item.id === expandedCraftId)
  );
  const activeCraftItem = CRAFT_ACCORDION[activeCraftIdx] ?? CRAFT_ACCORDION[0];
  const isHeaderInverted = theme === "dark" || headerOnDark;
  const ambientActive = !motionPaused && !shouldReduceMotion;

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (videoPaused || !ambientActive) {
      vid.pause();
    } else {
      vid.play().catch(() => {});
    }
  }, [videoPaused, ambientActive]);

  useEffect(() => {
    if (activeWork) {
      modalCloseRef.current?.focus();
    }
  }, [activeWork]);

  // Non-passive wheel stepping inside multi-plate lightbox gallery
  useEffect(() => {
    const el = modalImgWrapRef.current;
    if (!el || !activeWork || activeWork.plates.length <= 1) return undefined;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 20) return;
      const now = Date.now();
      const total = activeWork.plates.length;
      if (e.deltaY > 0 && plateIdx < total - 1) {
        e.preventDefault();
        if (now - wheelLockRef.current < 260) return;
        wheelLockRef.current = now;
        setImgLoadError(false);
        setPlateIdx((i) => Math.min(total - 1, i + 1));
      } else if (e.deltaY < 0 && plateIdx > 0) {
        e.preventDefault();
        if (now - wheelLockRef.current < 260) return;
        wheelLockRef.current = now;
        setImgLoadError(false);
        setPlateIdx((i) => Math.max(0, i - 1));
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [activeWork, plateIdx]);

  const scrollSectionToFrac = (refEl: HTMLElement | null, frac: number) => {
    if (!refEl) return;
    const pageH = Math.max(1, window.innerHeight - 80);
    const scrollable = Math.max(0, refEl.offsetHeight - pageH);
    const top = window.scrollY + refEl.getBoundingClientRect().top - 80;
    window.scrollTo({
      top: Math.max(0, top + scrollable * frac),
      behavior: "instant" as ScrollBehavior,
    });
  };

  const handleSpecimenSelect = (idx: number) => {
    setSpecimenIdx(idx);
    if (isStickyScroll) {
      const fracs = [0.06, 0.375, 0.625, 0.94];
      scrollSectionToFrac(reelRef.current, fracs[idx] ?? 0);
    }
  };

  const handleCraftSelect = (id: CraftAccordionItem["id"], idx: number) => {
    setExpandedCraftId(id);
    if (isStickyScroll) {
      const fracs = [0.06, 0.5, 0.94];
      scrollSectionToFrac(journeyRef.current, fracs[idx] ?? 0);
    }
  };

  const openCaseStudy = (id: string, triggerEl: HTMLButtonElement | null) => {
    modalTriggerRef.current = triggerEl;
    setPlateIdx(0);
    setImgLoadError(false);
    setActiveWorkId(id);
  };

  const closeCaseStudy = () => {
    setActiveWorkId(null);
    modalTriggerRef.current?.focus();
  };

  const applyFilterAndScroll = (cat: FilterCategoryId, q: string, pillLabel: string | null = null) => {
    setFilterId(cat);
    setQuery(q);
    setActivePillLabel(pillLabel);
    setMenuOpen(false);
    directoryRef.current?.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  const handleSpecPill = (pill: SpecPillItem) => {
    applyFilterAndScroll(pill.filterId, pill.query, pill.label);
  };

  const handleFooterSearch = (e: FormEvent) => {
    e.preventDefault();
    applyFilterAndScroll("all", footerQuery.trim(), footerQuery.trim() ? `Search: ${footerQuery.trim()}` : null);
  };

  const resetFilters = () => {
    setQuery("");
    setFooterQuery("");
    setFilterId("all");
    setActivePillLabel(null);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_ENTRIES.filter((entry) => {
      if (filterId !== "all" && entry.category !== filterId) return false;
      if (!q) return true;
      return (
        entry.name.toLowerCase().includes(q) ||
        entry.desc.toLowerCase().includes(q) ||
        entry.meta.toLowerCase().includes(q)
      );
    });
  }, [filterId, query]);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      {/* Fast Preloader */}
      <AnimatePresence>
        {!preloaderDone && (
          <motion.div
            id="preloader"
            className="lusion-preloader"
            aria-hidden="true"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: easeOut }}
          >
            <div className="preloader-bar-wrap">
              <div className="preloader-bar" style={{ transform: `scaleX(${loadPct / 100})` }} />
            </div>
            <div className="preloader-count tabular-nums">
              {String(loadPct).padStart(3, "0")}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fixed Auto-Inverting Lusion Header */}
      <header
        id="header"
        className={`site-header${isHeaderInverted ? " is-inverted" : ""}${menuOpen ? " is-menu-open" : ""}`}
      >
        <div className="f2-container header-inner">
          <a href="#top" className="lusion-wordmark" onClick={() => setMenuOpen(false)}>
            EUGMARS
          </a>

          <div className="header-right">
            <button
              type="button"
              className="header-wave-btn"
              data-motion-toggle
              aria-pressed={motionPaused}
              aria-label={motionPaused ? "Resume 3D ambient motion" : "Pause 3D ambient motion"}
              title={motionPaused ? "Resume 3D motion" : "Pause 3D motion"}
              onClick={() => setMotionPaused((p) => !p)}
            >
              <WaveCanvas active={ambientActive} inverted={isHeaderInverted} />
            </button>

            <a className="pill-cta-dark" href="https://github.com/eugmars825">
              <span className="pill-arrow-in" aria-hidden="true">
                <ArrowRightIcon size={15} />
              </span>
              <span className="pill-cta-text">GITHUB</span>
              <span className="pill-cta-dot" aria-hidden="true" />
            </a>

            <button
              ref={menuBtnRef}
              type="button"
              className={`pill-menu-btn${menuOpen ? " is-open" : ""}`}
              data-studio-menu
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="header-menu"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span className="pill-menu-labels">
                <span className="pill-menu-word">{menuOpen ? "CLOSE" : "MENU"}</span>
              </span>
              <span className="pill-menu-dots" aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Right-Edge Vertical Scroll Indicator */}
      <div id="scroll-indicator" className="scroll-indicator" aria-hidden="true">
        <motion.div className="scroll-indicator-bar" style={{ scaleY: scrollThumbScale }} />
      </div>

      {/* Floating Right-Aligned 3-Card Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="menu-scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: easeOut }}
            onClick={() => setMenuOpen(false)}
          >
            <motion.aside
              id="header-menu"
              className="menu-stack"
              role="dialog"
              aria-modal="true"
              aria-label="Studio navigation menu"
              initial={{ opacity: 0, y: -14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.985 }}
              transition={spring}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Card 1: Primary Navigation */}
              <nav className="menu-card menu-card-nav" aria-label="Menu navigation">
                {[
                  { label: "HOME", href: "#top" },
                  { label: "SHOWCASE", href: "#showcase" },
                  { label: "FEATURED WORK", href: "#featured" },
                  { label: "INDEX (21)", href: "#directory" },
                  { label: "BACKGROUND", href: "#background" },
                ].map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="menu-nav-link"
                    onClick={() => setMenuOpen(false)}
                  >
                    <span className="menu-nav-arrow" aria-hidden="true">
                      <ArrowRightIcon size={15} />
                    </span>
                    <span className="menu-nav-text">{item.label}</span>
                    <span className="menu-nav-dot" aria-hidden="true" />
                  </a>
                ))}
              </nav>

              {/* Card 2: Surface Mode + Quick Discipline Jumps */}
              <div className="menu-card menu-card-util">
                <div className="menu-util-head">
                  <span className="menu-util-label">SURFACE MODE</span>
                  <button
                    type="button"
                    className="menu-theme-pill"
                    data-theme-toggle
                    aria-pressed={theme === "dark"}
                    onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
                  >
                    {theme === "dark" ? "Dark B&W" : "Light B&W"}
                  </button>
                </div>
                <div className="menu-quick-grid">
                  {QUICK_FILTERS.map((qf) => (
                    <button
                      key={qf.id}
                      type="button"
                      className="menu-quick-btn"
                      onClick={() => applyFilterAndScroll(qf.id, "", qf.label)}
                    >
                      {qf.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Card 3: Studio Labs Highlight */}
              <a
                className="menu-card menu-card-labs"
                href="https://agy-uxdsf.pages.dev/"
                onClick={() => setMenuOpen(false)}
              >
                <span className="menu-labs-tag">STUDIO LABS</span>
                <div className="menu-labs-row">
                  <span className="menu-labs-title">UXdsf Studio</span>
                  <span className="menu-labs-arrow" aria-hidden="true">
                    <ArrowRightIcon size={18} />
                  </span>
                </div>
                <span className="menu-labs-sub">23 Antigravity Design &amp; UX Commands</span>
              </a>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <main id="main-content">
        {/* Section 1: Lusion Light Hero with Real-Time WebGL SDF Sculpture */}
        <section id="top" className="lusion-hero">
          <div className="f2-container lusion-hero-inner">
            <h1 className="lusion-hero-title">
              Physical hardware and interactive open-source software built to stand out.
            </h1>

            <div className="lusion-hero-stage-wrap">
              <div className="lusion-hero-stage">
                <LusionHeroCanvas paused={!ambientActive} dark={theme === "dark"} />
              </div>
              <div className="hero-stage-chips">
                <span className="hero-chip">Eugene Leung / eugmars825</span>
                <span className="hero-chip tabular-nums">16 Live Sites · 05 Hardware Studies</span>
              </div>
            </div>

            <div className="hero-scroll-bar">
              <span className="crosshair-mark" aria-hidden="true">+</span>
              <span className="crosshair-mark" aria-hidden="true">+</span>
              <a href="#showcase" className="hero-scroll-link">SCROLL TO EXPLORE</a>
              <span className="crosshair-mark" aria-hidden="true">+</span>
              <span className="crosshair-mark" aria-hidden="true">+</span>
            </div>
          </div>
        </section>

        {/* Section 2: Statement Split + Pinned 4-Stop Showcase Reel */}
        <section id="showcase" className="lusion-statement-section">
          <div className="f2-container">
            <h2 className="statement-display">
              <span className="statement-line statement-indent">Hardware Form,</span>
              <span className="statement-line">Brought to Code.</span>
            </h2>

            <div className="statement-grid">
              <div className="statement-preview-col">
                <div className="statement-preview-card">
                  <video
                    ref={videoRef}
                    className="statement-preview-video"
                    src="./media/video/studio-showreel.mp4"
                    poster="./media/portfolio/trailer-hero.webp"
                    width={1280}
                    height={720}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label="Studio showreel combining industrial design KeyShot renders and live demos of Vela Browser, CrossMac, and CamUP"
                  />
                </div>
                <div className="statement-caption-row">
                  <p className="statement-caption tabular-nums">
                    SHOWREEL 16:9 · HARDWARE TO CODE
                  </p>
                  <button
                    type="button"
                    className="statement-video-toggle"
                    data-video-toggle
                    aria-pressed={videoPaused}
                    onClick={() => setVideoPaused((p) => !p)}
                  >
                    {videoPaused ? "Play Reel" : "Pause Reel"}
                  </button>
                </div>
              </div>

              <div className="statement-copy-col">
                <p className="statement-copy">
                  From waterproof bike trailers and handheld gaming controllers modeled in SolidWorks to native Rust browsers, Zero-VM Windows tools, and Hong Kong web PWAs, every project is shipped with working builds and real source code.
                </p>
                <a className="pill-expand-btn" href="#featured">
                  <span className="pill-expand-dot" aria-hidden="true" />
                  <span className="pill-expand-text">FEATURED WORK</span>
                  <span className="pill-expand-arrow" aria-hidden="true">
                    <ArrowRightIcon size={15} />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Pinned Full-Width 4-Stop Showcase Reel */}
        <section
          id="showcase-reel"
          ref={reelRef}
          className={`lusion-reel-section${isStickyScroll ? " reel-sticky-active" : ""}`}
        >
          {isStickyScroll && (
            <div className="snap-stops" aria-hidden="true">
              {SHOWCASE_SPECIMENS.map((item, idx) => (
                <span
                  key={item.id}
                  className="snap-stop"
                  style={{ top: `calc(var(--page-h) * ${idx})` }}
                />
              ))}
            </div>
          )}
          <div className="reel-stage">
            <div className="f2-container reel-frame-inner">
              <CrosshairRow />

              <div className="reel-header-strip">
                <span className="reel-eyebrow tabular-nums">
                  {activeSpecimen.num} / 0{SHOWCASE_SPECIMENS.length} · {activeSpecimen.meta}
                </span>
                <span className="reel-eyebrow tabular-nums">
                  {isStickyScroll ? "SCROLL TO SCRUB" : "SELECT PLATE"}
                </span>
              </div>

              <div className="reel-canvas-wrap">
                <div
                  className={`reel-media-canvas${activeSpecimen.id === "envy" ? " is-board" : ""}`}
                >
                  <motion.img
                    key={activeSpecimen.id}
                    src={activeSpecimen.src}
                    alt={activeSpecimen.alt}
                    width={activeSpecimen.width}
                    height={activeSpecimen.height}
                    initial={{ opacity: 0.45, scale: 1.015 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2, ease: easeOut }}
                  />
                </div>
              </div>

              <div className="reel-footer-strip">
                <div className="reel-title-group">
                  <h3 className="reel-specimen-title">{activeSpecimen.title}</h3>
                  <p className="reel-specimen-summary">{activeSpecimen.summary}</p>
                </div>

                {activeSpecimen.kind === "industrial" && activeSpecimen.workId ? (
                  <button
                    type="button"
                    className="pill-fill-btn"
                    data-specimen-action
                    onClick={(e) => openCaseStudy(activeSpecimen.workId!, e.currentTarget)}
                  >
                    <span className="pill-fill-bg" aria-hidden="true" />
                    <span className="pill-fill-label">INSPECT STUDY</span>
                  </button>
                ) : (
                  <a
                    className="pill-fill-btn"
                    data-specimen-action
                    href={activeSpecimen.href}
                  >
                    <span className="pill-fill-bg" aria-hidden="true" />
                    <span className="pill-fill-label">OPEN LIVE SITE</span>
                  </a>
                )}
              </div>

              <div className="reel-progress-track" aria-hidden="true">
                <motion.div
                  className="reel-progress-fill"
                  style={{
                    scaleX: isStickyScroll
                      ? reelProgress
                      : (specimenIdx + 1) / SHOWCASE_SPECIMENS.length,
                  }}
                />
              </div>

              <div className="reel-rail" role="group" aria-label="Showcase plates">
                {SHOWCASE_SPECIMENS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    className="reel-rail-btn"
                    data-specimen-btn={item.id}
                    aria-pressed={idx === specimenIdx}
                    onClick={() => handleSpecimenSelect(idx)}
                  >
                    <span className="tabular-nums">{item.num}</span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>

              <CrosshairRow />
            </div>
          </div>
        </section>

        {/* Section 3: Featured Work 2-Column Editorial Grid */}
        <section id="featured" className="lusion-featured-section">
          <div className="f2-container">
            <div className="featured-header">
              <h2 className="featured-display">Featured Work</h2>
              <p className="featured-disclaimer">
                A curated selection spanning industrial CAD assemblies, KeyShot studio renders, and live cross-platform desktop software.
              </p>
            </div>

            <div className="featured-grid">
              {FEATURED_CARDS.map((card, idx) => {
                const isOffset = idx % 2 === 1;
                const inner = (
                  <>
                    <div
                      className="work-card-media"
                      style={{ aspectRatio: `${card.width} / ${card.height}` }}
                    >
                      <img
                        src={card.src}
                        alt={card.alt}
                        width={card.width}
                        height={card.height}
                        loading="lazy"
                      />
                    </div>
                    <p className="work-card-tags tabular-nums">{card.tags}</p>
                    <div className="work-card-title-row">
                      <span className="work-card-arrow" aria-hidden="true">
                        <ArrowRightIcon size={24} />
                      </span>
                      <span className="work-card-title">{card.title}</span>
                    </div>
                  </>
                );

                return card.kind === "industrial" && card.workId ? (
                  <motion.button
                    key={card.id}
                    type="button"
                    className={`work-card${isOffset ? " is-offset" : ""}`}
                    data-open-case={card.workId}
                    aria-label={`Open case study for ${card.title}`}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.35, ease: easeOut }}
                    onClick={(e) => openCaseStudy(card.workId!, e.currentTarget)}
                  >
                    {inner}
                  </motion.button>
                ) : (
                  <motion.a
                    key={card.id}
                    href={card.href}
                    className={`work-card${isOffset ? " is-offset" : ""}`}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.35, ease: easeOut }}
                  >
                    {inner}
                  </motion.a>
                );
              })}
            </div>

            <div className="featured-cta-center">
              <a className="pill-expand-btn" href="#directory">
                <span className="pill-expand-dot" aria-hidden="true" />
                <span className="pill-expand-text">SEE ALL 21 WORKS</span>
                <span className="pill-expand-arrow" aria-hidden="true">
                  <ArrowRightIcon size={15} />
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* Section 4: Dark Polarity Immersive Journey & Craft (Pure Black + WebGL Portal) */}
        <section
          id="journey"
          ref={journeyRef}
          className={`lusion-journey-section${isStickyScroll ? " journey-sticky-active" : ""}`}
        >
          {isStickyScroll && (
            <div className="snap-stops" aria-hidden="true">
              {CRAFT_ACCORDION.map((item, idx) => (
                <span
                  key={item.id}
                  className="snap-stop"
                  style={{ top: `calc(var(--page-h) * ${idx})` }}
                />
              ))}
            </div>
          )}
          <div className="journey-stage">
            <div className="portal-bg-wrap" aria-hidden="true">
              <LusionPortalCanvas paused={!ambientActive} progress={journeyProg} />
            </div>
            <div className="f2-container journey-inner">
              <div className="journey-head">
                <h2 className="journey-display">
                  Where Industrial Craft Meets Local Software
                </h2>
              </div>

              <div className="journey-grid">
                <div className="journey-visual-col">
                  <motion.div
                    className="journey-plate-frame"
                    style={{ y: craftVisualY, rotate: craftVisualRotate }}
                  >
                    <motion.img
                      key={activeCraftItem.plate.src}
                      src={activeCraftItem.plate.src}
                      alt={activeCraftItem.plate.alt}
                      width={activeCraftItem.plate.width}
                      height={activeCraftItem.plate.height}
                      loading="lazy"
                      initial={{ opacity: 0.45, scale: 1.015 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.2, ease: easeOut }}
                    />
                  </motion.div>
                  <p className="journey-plate-caption tabular-nums">
                    {activeCraftItem.index} / {activeCraftItem.title} · {activeCraftItem.metric}
                  </p>
                </div>

                <div className="journey-accordion">
                  <div className="journey-progress-track" aria-hidden="true">
                    <motion.div
                      className="journey-progress-fill"
                      style={{
                        scaleX: isStickyScroll
                          ? journeyProgress
                          : (activeCraftIdx + 1) / CRAFT_ACCORDION.length,
                      }}
                    />
                  </div>
                  {CRAFT_ACCORDION.map((item, idx) => {
                    const isOpen = expandedCraftId === item.id;
                    const panelId = `craft-panel-${item.id}`;
                    return (
                      <div key={item.id} className={`journey-acc-item${isOpen ? " is-open" : ""}`}>
                        <button
                          type="button"
                          className="journey-acc-trigger"
                          data-craft-acc={item.id}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => handleCraftSelect(item.id, idx)}
                        >
                          <span className="journey-acc-left">
                            <span className="journey-acc-index tabular-nums">{item.index}</span>
                            <span className="journey-acc-title">{item.title}</span>
                          </span>
                          <span className="journey-acc-icon" aria-hidden="true">
                            {isOpen ? <MinusIcon size={18} /> : <PlusIcon size={18} />}
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              id={panelId}
                              className="journey-acc-panel"
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.22, ease: easeOut }}
                            >
                              <div className="journey-acc-body">
                                <p className="journey-metric tabular-nums">{item.metric}</p>
                                <p className="journey-copy">{item.body}</p>
                                <div>
                                  {item.actionType === "modal" ? (
                                    <button
                                      type="button"
                                      className="pill-cobalt-btn"
                                      onClick={(e) => openCaseStudy(item.actionTarget, e.currentTarget)}
                                    >
                                      {item.actionLabel}
                                    </button>
                                  ) : (
                                    <a className="pill-cobalt-btn" href={item.actionTarget}>
                                      {item.actionLabel}
                                    </a>
                                  )}
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="journey-pills-wrap">
                <span className="journey-pills-label tabular-nums">TOOLCHAIN &amp; MATERIALS</span>
                <div className="journey-pills" role="group" aria-label="Filter archive by tool or discipline">
                  {SPEC_PILLS.map((pill) => (
                    <button
                      key={pill.label}
                      type="button"
                      className="journey-pill"
                      data-spec-pill={pill.label}
                      onClick={() => handleSpecPill(pill)}
                    >
                      {pill.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Complete 21-Work Ledger */}
        <section id="directory" ref={directoryRef} className="lusion-light-band">
          <div className="f2-container">
            <div className="band-header">
              <div>
                <p className="band-eyebrow tabular-nums">04 / COMPLETE INDEX</p>
                <h2 className="band-display">All 21 works</h2>
              </div>
              <p className="band-desc">
                Filter across industrial design studies, desktop apps, web PWAs, CLI security tools, and Antigravity plugins.
              </p>
            </div>

            <figure className="directory-cover-plate">
              <img
                src="./media/directory-mono-cover.webp"
                alt="Editorial two-ink print cover in charcoal and signal red on pale beige paper reading Complete Index, 04, EUGMARS825 / 21 WORKS, 2019-2026 alongside a halftone drafting compass arc"
                width={1344}
                height={756}
                loading="lazy"
              />
              <figcaption className="directory-cover-caption">
                <span>Editorial print plate | Charcoal (#30343A) + Signal Red (#C83232) on Pale Beige (#F5F1E8)</span>
                <span className="tabular-nums">Plate 04 / Index</span>
              </figcaption>
            </figure>

            <div className="filter-bar">
              <div className="tab-track" role="tablist" aria-label="Work disciplines">
                {FILTER_TABS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={filterId === t.id}
                    className="tab-btn"
                    onClick={() => {
                      setFilterId(t.id);
                      setActivePillLabel(null);
                    }}
                  >
                    {filterId === t.id && (
                      <motion.span layoutId="hub-filter-pill" className="tab-pill" transition={spring} />
                    )}
                    <span className="tab-label">{t.label}</span>
                  </button>
                ))}
              </div>

              <div className="search-field">
                <label htmlFor="hub-search" className="search-label">
                  Filter index
                </label>
                <input
                  id="hub-search"
                  type="search"
                  className="search-input"
                  placeholder="Title, material, language..."
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActivePillLabel(null);
                  }}
                />
              </div>
            </div>

            {activePillLabel && (
              <div className="pill-filter-banner" data-pill-banner>
                <span>Filtered by: <strong>{activePillLabel}</strong></span>
                <button type="button" className="ctrl-pill" onClick={resetFilters}>
                  Clear
                </button>
              </div>
            )}

            <p className="dir-count-line tabular-nums" aria-live="polite">
              Showing {filtered.length} of {ALL_ENTRIES.length} works
            </p>

            {filtered.length === 0 ? (
              <div className="empty-box" data-empty-state>
                <p>No works match "{query}" in the selected discipline.</p>
                <button type="button" className="ctrl-pill" onClick={resetFilters}>
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="archive-gallery">
                {filtered.map((entry) => (
                  <article key={entry.id} className="archive-card">
                    {entry.kind === "industrial" ? (
                      <button
                        type="button"
                        className="archive-card-media-trigger"
                        aria-label={`Inspect ${entry.name} case study`}
                        onClick={(e) => openCaseStudy(entry.work.id, e.currentTarget)}
                      >
                        <img
                          src={entry.previewSrc}
                          alt={entry.previewAlt}
                          width={entry.previewWidth}
                          height={entry.previewHeight}
                          loading="lazy"
                        />
                      </button>
                    ) : (
                      <a
                        className="archive-card-media-trigger"
                        href={entry.siteUrl}
                        aria-label={`Open ${entry.name} live website`}
                      >
                        <img
                          src={entry.previewSrc}
                          alt={entry.previewAlt}
                          width={entry.previewWidth}
                          height={entry.previewHeight}
                          loading="lazy"
                        />
                      </a>
                    )}

                    <div className="archive-card-body">
                      <p className="archive-card-meta tabular-nums">{entry.tagLine}</p>
                      {entry.kind === "industrial" ? (
                        <button
                          type="button"
                          className="archive-card-title-btn"
                          onClick={(e) => openCaseStudy(entry.work.id, e.currentTarget)}
                        >
                          <span className="archive-card-arrow" aria-hidden="true">
                            <ArrowRightIcon size={18} />
                          </span>
                          <span className="archive-card-title-text">{entry.name}</span>
                        </button>
                      ) : (
                        <a className="archive-card-title-btn" href={entry.siteUrl}>
                          <span className="archive-card-arrow" aria-hidden="true">
                            <ArrowRightIcon size={18} />
                          </span>
                          <span className="archive-card-title-text">{entry.name}</span>
                        </a>
                      )}
                      <p className="archive-card-desc">{entry.desc}</p>
                    </div>

                    <div className="archive-card-actions">
                      {entry.kind === "industrial" ? (
                        <button
                          type="button"
                          className="pill-cobalt-btn"
                          onClick={(e) => openCaseStudy(entry.work.id, e.currentTarget)}
                        >
                          Inspect Study
                        </button>
                      ) : (
                        <>
                          <a className="pill-cobalt-btn" href={entry.siteUrl}>Live Site</a>
                          <a className="ctrl-pill" href={entry.repoUrl}>GitHub</a>
                        </>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Section 6: Practice & Background */}
        <section id="background" className="lusion-light-band lusion-bg-band">
          <div className="f2-container">
            <div className="band-header">
              <div>
                <p className="band-eyebrow tabular-nums">05 / PRACTICE &amp; BACKGROUND</p>
                <h2 className="band-display">Experience, education &amp; craft</h2>
              </div>
              <p className="band-desc">
                Public career summary spanning aviation operations, enterprise device support, industrial CAD modeling, and user-centered software tooling.
              </p>
            </div>

            <div className="bg-grid">
              <div>
                <p className="bio-statement">
                  Detail-oriented product designer working across physical fabrication, fleet device operations, and local-first software interfaces.
                </p>
                <div className="skill-list">
                  {SKILL_GROUPS.map((sg) => (
                    <div key={sg.label} className="skill-row">
                      <p className="skill-label">{sg.label}</p>
                      <p className="skill-items">{sg.items}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="timeline-heading">WORK EXPERIENCE</p>
                <div className="exp-list">
                  {EXPERIENCE.map((item) => (
                    <div key={`${item.org}-${item.period}`} className="exp-row">
                      <div className="exp-top">
                        <div>
                          <span className="exp-role">{item.role}</span>{" "}
                          <span className="exp-org">/ {item.org}</span>
                        </div>
                        <span className="exp-period tabular-nums">{item.period}</span>
                      </div>
                      <ul className="exp-points">
                        {item.points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <p className="timeline-heading">EDUCATION</p>
                <div className="edu-list">
                  {EDUCATION.map((ed) => (
                    <div key={ed.degree} className="edu-row">
                      <div>
                        <div className="edu-degree">{ed.degree}</div>
                        <div className="edu-school">{ed.school}</div>
                      </div>
                      <span className="exp-period tabular-nums">{ed.period}</span>
                    </div>
                  ))}
                </div>

                <p className="timeline-heading">CREDENTIALS</p>
                <ul className="cred-list">
                  {CREDENTIALS.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section 7: Closing Dark Polarity CTA */}
        <section id="end-section" className="lusion-end-section">
          <div className="portal-bg-wrap" aria-hidden="true">
            <LusionPortalCanvas paused={!ambientActive} progress={0.85} />
          </div>
          <div className="f2-container end-inner">
            <CrosshairRow />
            <div className="end-center">
              <p className="end-eyebrow">IS YOUR NEXT PROJECT READY TO SHIP?</p>
              <a className="end-cta-link" href="https://github.com/eugmars825">
                <span>Let&apos;s build</span>
                <span>together.</span>
              </a>
              <div className="end-stickers tabular-nums">
                <span className="sticker sticker-lime">16 LIVE SITES</span>
                <span className="sticker sticker-cobalt">05 CAD STUDIES</span>
                <span className="sticker sticker-outline">MITNC-1.0</span>
              </div>
            </div>
            <CrosshairRow />
          </div>
        </section>
      </main>

      {/* Section 8: Pure White Lusion Footer */}
      <footer id="footer-section" className="lusion-footer">
        <div className="f2-container">
          <div className="footer-grid">
            <div className="footer-col-brand">
              <p className="footer-wordmark">EUGMARS</p>
              <p className="footer-address">
                Hong Kong
                <br />
                Industrial Design &amp;
                <br />
                Open-Source Software
              </p>
            </div>

            <div className="footer-col-links">
              <div className="footer-link-group">
                <a className="footer-nav-link" href="https://github.com/eugmars825">GitHub</a>
                <a className="footer-nav-link" href="https://velabrowser.pages.dev/">Vela Browser</a>
                <a className="footer-nav-link" href="https://crossmac.pages.dev/">CrossMac</a>
                <a className="footer-nav-link" href="https://camup-app.pages.dev/">CamUP</a>
                <a className="footer-nav-link" href="https://agy-uxdsf.pages.dev/">UXdsf</a>
              </div>
              <div className="footer-meta-block">
                <span className="footer-meta-label">Licenses</span>
                <a className="footer-nav-link" href="https://github.com/the-shop/mitnc">MITNC-1.0</a>
                <span className="footer-meta-sub">CrossMac is MIT</span>
              </div>
            </div>

            <div className="footer-col-search">
              <p className="footer-search-heading">
                Search the
                <br />
                21-work archive
              </p>
              <form className="footer-search-form" onSubmit={handleFooterSearch}>
                <label htmlFor="footer-search" className="sr-only">
                  Search projects, CAD, or programming language
                </label>
                <input
                  id="footer-search"
                  type="search"
                  className="footer-search-input"
                  placeholder="Search projects, CAD, Rust..."
                  value={footerQuery}
                  onChange={(e) => setFooterQuery(e.target.value)}
                />
                <button
                  type="submit"
                  className="footer-search-submit"
                  data-footer-search-submit
                  aria-label="Search archive"
                >
                  <ArrowRightIcon size={18} />
                </button>
              </form>
            </div>
          </div>

          <div className="footer-bottom">
            <span>Eugene Leung (eugmars825)</span>
            <span className="tabular-nums">16 Live Cloudflare Pages Sites</span>
            <a className="footer-bottom-link" href="/robots.txt">robots.txt</a>
            <button
              type="button"
              className="footer-top-btn"
              data-back-to-top
              aria-label="Back to top"
              onClick={() => window.scrollTo({ top: 0, behavior: shouldReduceMotion ? "auto" : "smooth" })}
            >
              <ArrowUpIcon size={18} />
            </button>
          </div>
        </div>
      </footer>

      {/* Bottom Dark Bar */}
      <div id="bottom-bar" className="lusion-bottom-bar">
        <div className="f2-container bottom-bar-inner">
          <div className="bottom-bar-row">
            <div>
              <p className="bottom-bar-eyebrow">KEEP EXPLORING</p>
              <p className="bottom-bar-title">GITHUB PROFILE</p>
            </div>
            <a className="bottom-bar-link" href="https://github.com/eugmars825">
              <span>OPEN GITHUB</span>
              <span className="bottom-bar-line" aria-hidden="true" />
              <ArrowRightIcon size={16} />
            </a>
          </div>
          <CrosshairRow />
        </div>
      </div>

      {/* Case-Study Lightbox Dialog */}
      <AnimatePresence>
        {activeWork && activePlate && (
          <motion.div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={closeCaseStudy}
          >
            <motion.div
              className="modal-panel"
              initial={{ opacity: 0, y: 12, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.99 }}
              transition={spring}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-bar">
                <p className="modal-bar-title tabular-nums">
                  {activeWork.index} / {activeWork.title} ({plateIdx + 1} of {activeWork.plates.length})
                </p>
                <button
                  ref={modalCloseRef}
                  type="button"
                  className="ctrl-pill"
                  data-modal-close
                  aria-label="Close case study dialog"
                  onClick={closeCaseStudy}
                >
                  <CloseIcon size={17} />
                  <span>Close</span>
                </button>
              </div>

              <div className="modal-content">
                <div className="modal-gallery">
                  <div className="modal-img-wrap" ref={modalImgWrapRef}>
                    {imgLoadError ? (
                      <div className="modal-img-error">
                        Unable to load plate image. Use Next/Previous or close and retry.
                      </div>
                    ) : (
                      <img
                        key={activePlate.src}
                        src={activePlate.src}
                        alt={activePlate.alt}
                        width={activePlate.width}
                        height={activePlate.height}
                        onError={() => setImgLoadError(true)}
                      />
                    )}
                  </div>
                  <div className="modal-gallery-bar">
                    <p className="modal-caption">
                      {activePlate.caption}
                      {activeWork.plates.length > 1 ? " Scroll or use Prev / Next." : ""}
                    </p>
                    {activeWork.plates.length > 1 && (
                      <div className="modal-nav-group">
                        <button
                          type="button"
                          className="ctrl-pill"
                          data-plate-prev
                          aria-label="Previous plate"
                          onClick={() => {
                            setImgLoadError(false);
                            setPlateIdx((i) => (i - 1 + activeWork.plates.length) % activeWork.plates.length);
                          }}
                        >
                          <ChevronLeftIcon size={16} />
                          <span>Prev</span>
                        </button>
                        <button
                          type="button"
                          className="ctrl-pill"
                          data-plate-next
                          aria-label="Next plate"
                          onClick={() => {
                            setImgLoadError(false);
                            setPlateIdx((i) => (i + 1) % activeWork.plates.length);
                          }}
                        >
                          <span>Next</span>
                          <ChevronRightIcon size={16} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="modal-specs">
                  <h2 id="case-modal-title" className="modal-project-title">
                    {activeWork.title}
                  </h2>
                  <p className="modal-brief">{activeWork.brief}</p>

                  <dl className="modal-spec-dl">
                    <div className="modal-spec-row">
                      <dt>Year &amp; Context</dt>
                      <dd className="tabular-nums">{activeWork.year} | {activeWork.context}</dd>
                    </div>
                    <div className="modal-spec-row">
                      <dt>Materials &amp; Finish</dt>
                      <dd>{activeWork.materials}</dd>
                    </div>
                    <div className="modal-spec-row">
                      <dt>Key Envelope / Specs</dt>
                      <dd>{activeWork.dimensions}</dd>
                    </div>
                  </dl>

                  <ul className="modal-highlights">
                    {activeWork.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
