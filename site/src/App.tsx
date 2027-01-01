import { useEffect, useMemo, useRef, useState } from "react";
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
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  MenuIcon,
  MinusIcon,
  MoonIcon,
  PlusIcon,
  SunIcon,
} from "./components/Icons";
import {
  CRAFT_ACCORDION,
  CREDENTIALS,
  CraftAccordionItem,
  EDUCATION,
  EXPERIENCE,
  FilterCategoryId,
  INDUSTRIAL_WORKS,
  IndustrialWork,
  REEL_ACTS,
  SKILL_GROUPS,
  SOFTWARE_PROJECTS,
  SPEC_PILLS,
  SpecPillItem,
} from "./data/portfolio";

type Theme = "dark" | "light";

const spring = { type: "spring" as const, stiffness: 450, damping: 36, mass: 0.8 };
const easeOut = [0.22, 1, 0.36, 1] as const;

interface HeroBgSlide {
  id: string;
  label: string;
  src: string;
}

const HERO_BG_SLIDES: HeroBgSlide[] = [
  { id: "bg-trailer", label: "Bike Trailer", src: "./media/portfolio/trailer-hero.webp" },
  { id: "bg-spacev", label: "LEGO Space V", src: "./media/portfolio/spacev-hero.webp" },
  { id: "bg-envy-studio", label: "Envy Studio", src: "./media/portfolio/envy-studio.webp" },
  { id: "bg-trailer-model", label: "Scale Model", src: "./media/portfolio/trailer-detail.webp" },
  { id: "bg-cad", label: "Control Drawing", src: "./media/portfolio/envy-drawing.webp" },
];

interface HeroSpecimen {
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

const HERO_SPECIMENS: HeroSpecimen[] = [
  {
    id: "trailer",
    num: "01",
    label: "Bike Trailer",
    title: "Various Bike Trailer",
    summary: "40 L waterproof cycle-camping trailer with sub-10-second hitch and fold-out table.",
    meta: "Industrial Design | 2022 | BCU",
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
    meta: "Industrial Design | 2021 | HKDI",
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
    meta: "Desktop App | C++ | Live Site",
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
    meta: "Desktop App | Rust | Live Site",
    src: "./media/flagships/vela-preview.webp",
    alt: "Vela Browser promo banner showing Dust Slant UI and live Chrome Core and Gecko switching",
    width: 1280,
    height: 640,
    kind: "software",
    href: "https://velabrowser.pages.dev/",
  },
];

interface DrawerLink {
  label: string;
  href: string;
  index: string;
  previewSrc: string;
  previewAlt: string;
  previewMeta: string;
}

const DRAWER_LINKS: DrawerLink[] = [
  {
    label: "FEATURED",
    href: "#featured",
    index: "01",
    previewSrc: "./media/portfolio/trailer-hero.webp",
    previewAlt: "Four colorway editions of Various bike trailer on a forest trail",
    previewMeta: "4 Full-Page Studio Plates",
  },
  {
    label: "SHOWCASE",
    href: "#showcase",
    index: "02",
    previewSrc: "./media/portfolio/envy-drawing.webp",
    previewAlt: "SolidWorks orthographic drawing of Envy V2 controller case",
    previewMeta: "Envy V2 Control Drawing | Act 01",
  },
  {
    label: "CRAFT",
    href: "#craft",
    index: "03",
    previewSrc: "./media/portfolio/trailer-detail.webp",
    previewAlt: "Physical scale model of Various bike trailer on a studio desk",
    previewMeta: "Hardware, Desktop & Systems",
  },
  {
    label: "SOFTWARE",
    href: "#flagships",
    index: "04",
    previewSrc: "./media/flagships/vela-preview.webp",
    previewAlt: "Vela Browser desktop promo preview",
    previewMeta: "16 Live Open-Source Sites",
  },
  {
    label: "INDUSTRIAL",
    href: "#industrial",
    index: "05",
    previewSrc: "./media/portfolio/envy-hero.webp",
    previewAlt: "Envy V2 mobile gaming controller presentation board",
    previewMeta: "5 CAD & Product Design Studies",
  },
  {
    label: "INDEX (21)",
    href: "#directory",
    index: "06",
    previewSrc: "./media/directory-mono-cover.webp",
    previewAlt: "Two-ink editorial print cover for the Complete 21-Work Index",
    previewMeta: "Filterable Ledger | 2019-2026",
  },
  {
    label: "BACKGROUND",
    href: "#background",
    index: "07",
    previewSrc: "./media/portfolio/spacev-hero.webp",
    previewAlt: "KeyShot render of LEGO Space V rover on coastal sand",
    previewMeta: "Experience, HKDI & BCU",
  },
];

const PAGE_SECTIONS = [
  { id: "top", num: "01", label: "Hero" },
  { id: "featured", num: "02", label: "Featured" },
  { id: "showcase", num: "03", label: "Showcase" },
  { id: "craft", num: "04", label: "Craft" },
  { id: "toolkit", num: "05", label: "Toolchain" },
  { id: "flagships", num: "06", label: "Software" },
  { id: "industrial", num: "07", label: "Industrial" },
  { id: "directory", num: "08", label: "Index (21)" },
  { id: "background", num: "09", label: "Background" },
] as const;

const FILTER_TABS: { id: FilterCategoryId; label: string }[] = [
  { id: "all", label: "All (21)" },
  { id: "industrial", label: "Industrial (5)" },
  { id: "Desktop Apps", label: "Desktop (5)" },
  { id: "Web PWAs", label: "PWAs (3)" },
  { id: "CLI & Security", label: "CLI (2)" },
  { id: "Antigravity Plugins", label: "Plugins (6)" },
];

type IndexEntry =
  | {
      kind: "software";
      id: string;
      name: string;
      category: string;
      meta: string;
      desc: string;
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
      desc: string;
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
    desc: w.summary,
    work: w,
    group: 4,
  })),
  ...SOFTWARE_PROJECTS.map<IndexEntry>((p) => ({
    kind: "software",
    id: p.id,
    name: p.name,
    category: p.category,
    meta: `${p.category} | ${p.lang} | ${p.license}`,
    desc: p.desc,
    siteUrl: p.siteUrl,
    repoUrl: p.repoUrl,
    group: p.group,
  })),
];

export function App() {
  const shouldReduceMotion = useReducedMotion();
  const [theme, setTheme] = useState<Theme>(() =>
    typeof document !== "undefined" && document.documentElement.getAttribute("data-theme") === "light"
      ? "light"
      : "dark"
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerPreviewIdx, setDrawerPreviewIdx] = useState(0);
  const [bgSlideIdx, setBgSlideIdx] = useState(0);
  const [bgPaused, setBgPaused] = useState(false);
  const [filterId, setFilterId] = useState<FilterCategoryId>("all");
  const [query, setQuery] = useState("");
  const [activePillLabel, setActivePillLabel] = useState<string | null>(null);
  const [specimenIdx, setSpecimenIdx] = useState(0);
  const [activeAct, setActiveAct] = useState(0);
  const [isStickyScroll, setIsStickyScroll] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState<string>("top");
  const [expandedCraftId, setExpandedCraftId] = useState<CraftAccordionItem["id"]>("hardware");
  const [activeWorkId, setActiveWorkId] = useState<string | null>(null);
  const [plateIdx, setPlateIdx] = useState(0);
  const [imgLoadError, setImgLoadError] = useState(false);

  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const drawerCloseRef = useRef<HTMLButtonElement>(null);
  const modalTriggerRef = useRef<HTMLButtonElement | null>(null);
  const modalCloseRef = useRef<HTMLButtonElement>(null);
  const modalImgWrapRef = useRef<HTMLDivElement>(null);
  const wheelLockRef = useRef(0);
  const featuredRef = useRef<HTMLElement>(null);
  const reelRef = useRef<HTMLElement>(null);
  const craftRef = useRef<HTMLElement>(null);
  const toolkitRef = useRef<HTMLElement>(null);
  const directoryRef = useRef<HTMLElement>(null);

  const { scrollYProgress: pageScrollProgress } = useScroll();

  const { scrollYProgress: featuredProgress } = useScroll({
    target: featuredRef,
    offset: ["start 68px", "end end"],
  });
  const featuredMediaY = useTransform(featuredProgress, [0, 1], shouldReduceMotion ? [0, 0] : [10, -10]);
  const featuredMediaScale = useTransform(featuredProgress, [0, 1], shouldReduceMotion ? [1, 1] : [1, 1.015]);

  const { scrollYProgress: reelProgress } = useScroll({
    target: reelRef,
    offset: ["start 68px", "end end"],
  });
  const reelPlateAY = useTransform(reelProgress, [0, 1], shouldReduceMotion ? [0, 0] : [20, -28]);
  const reelPlateBY = useTransform(reelProgress, [0, 1], shouldReduceMotion ? [0, 0] : [42, -46]);
  const reelPlateARotate = useTransform(reelProgress, [0, 1], shouldReduceMotion ? [0, 0] : [-1.8, 0.8]);
  const reelPlateBRotate = useTransform(reelProgress, [0, 1], shouldReduceMotion ? [0, 0] : [2.4, -1.6]);

  const { scrollYProgress: craftProgress } = useScroll({
    target: craftRef,
    offset: ["start 68px", "end end"],
  });
  const craftVisualY = useTransform(craftProgress, [0, 1], shouldReduceMotion ? [0, 0] : [16, -16]);
  const craftVisualRotate = useTransform(craftProgress, [0, 1], shouldReduceMotion ? [0, 0] : [-2.6, 1.4]);

  const { scrollYProgress: toolkitProgress } = useScroll({
    target: toolkitRef,
    offset: ["start end", "end start"],
  });
  const pillDriftEven = useTransform(toolkitProgress, [0, 1], shouldReduceMotion ? [0, 0] : [-12, 12]);
  const pillDriftOdd = useTransform(toolkitProgress, [0, 1], shouldReduceMotion ? [0, 0] : [12, -12]);

  useMotionValueEvent(featuredProgress, "change", (latest) => {
    if (!isStickyScroll) return;
    const nextIdx = latest < 0.17 ? 0 : latest < 0.5 ? 1 : latest < 0.83 ? 2 : 3;
    if (nextIdx !== specimenIdx) setSpecimenIdx(nextIdx);
  });

  useMotionValueEvent(reelProgress, "change", (latest) => {
    if (!isStickyScroll) return;
    const nextAct = latest < 0.25 ? 0 : latest < 0.75 ? 1 : 2;
    if (nextAct !== activeAct) setActiveAct(nextAct);
  });

  useMotionValueEvent(craftProgress, "change", (latest) => {
    if (!isStickyScroll) return;
    const nextId: CraftAccordionItem["id"] =
      latest < 0.25 ? "hardware" : latest < 0.75 ? "desktop" : "systems";
    if (nextId !== expandedCraftId) setExpandedCraftId(nextId);
  });

  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) return undefined;
    const els = PAGE_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (els.length === 0) return undefined;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSectionId(entry.target.id);
          }
        }
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: 0 }
    );
    for (const el of els) obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(min-width: 1024px) and (min-height: 700px)");
    const update = () => setIsStickyScroll(mq.matches && !shouldReduceMotion);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (bgPaused || shouldReduceMotion) return undefined;
    const timer = window.setInterval(() => {
      setBgSlideIdx((i) => (i + 1) % HERO_BG_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [bgPaused, shouldReduceMotion]);

  const activeBgSlide = HERO_BG_SLIDES[bgSlideIdx] ?? HERO_BG_SLIDES[0];
  const activeSpecimen = HERO_SPECIMENS[specimenIdx] ?? HERO_SPECIMENS[0];
  const currentAct = REEL_ACTS[activeAct] ?? REEL_ACTS[0];
  const activeCraftIdx = Math.max(
    0,
    CRAFT_ACCORDION.findIndex((item) => item.id === expandedCraftId)
  );
  const activeCraftItem = CRAFT_ACCORDION[activeCraftIdx] ?? CRAFT_ACCORDION[0];
  const activeDrawerLink = DRAWER_LINKS[drawerPreviewIdx] ?? DRAWER_LINKS[0];

  const activeWork = activeWorkId
    ? INDUSTRIAL_WORKS.find((w) => w.id === activeWorkId) ?? null
    : null;
  const activePlate = activeWork ? activeWork.plates[plateIdx] ?? activeWork.plates[0] : null;

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("hub-site-theme", theme);
    } catch {}
  }, [theme]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (activeWork) {
          setActiveWorkId(null);
          modalTriggerRef.current?.focus();
        } else if (drawerOpen) {
          setDrawerOpen(false);
          menuBtnRef.current?.focus();
        }
      } else if (activeWork && activeWork.plates.length > 1) {
        if (e.key === "ArrowRight") {
          setImgLoadError(false);
          setPlateIdx((i) => (i + 1) % activeWork.plates.length);
        } else if (e.key === "ArrowLeft") {
          setImgLoadError(false);
          setPlateIdx((i) => (i - 1 + activeWork.plates.length) % activeWork.plates.length);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeWork, drawerOpen]);

  useEffect(() => {
    if (activeWork) {
      modalCloseRef.current?.focus();
    }
  }, [activeWork]);

  useEffect(() => {
    if (drawerOpen) {
      drawerCloseRef.current?.focus();
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
    return undefined;
  }, [drawerOpen]);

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
    const pageH = Math.max(1, window.innerHeight - 68);
    const scrollable = Math.max(0, refEl.offsetHeight - pageH);
    const top = window.scrollY + refEl.getBoundingClientRect().top - 68;
    window.scrollTo({
      top: Math.max(0, top + scrollable * frac),
      behavior: "instant" as ScrollBehavior,
    });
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

  const closeDrawer = () => {
    setDrawerOpen(false);
    menuBtnRef.current?.focus();
  };

  const handleHeroSpecimen = (idx: number) => {
    setSpecimenIdx(idx);
    if (isStickyScroll) {
      scrollSectionToFrac(featuredRef.current, idx / (HERO_SPECIMENS.length - 1));
    }
  };

  const handleReelChapter = (idx: number) => {
    setActiveAct(idx);
    if (isStickyScroll) {
      scrollSectionToFrac(reelRef.current, idx / (REEL_ACTS.length - 1));
    }
  };

  const handleCraftSelect = (id: CraftAccordionItem["id"], idx: number) => {
    setExpandedCraftId(id);
    if (isStickyScroll) {
      scrollSectionToFrac(craftRef.current, idx / (CRAFT_ACCORDION.length - 1));
    }
  };

  const handleSpecPill = (pill: SpecPillItem) => {
    setFilterId(pill.filterId);
    setQuery(pill.query);
    setActivePillLabel(pill.label);
    directoryRef.current?.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  const resetFilters = () => {
    setQuery("");
    setFilterId("all");
    setActivePillLabel(null);
  };

  const leadSoftware = SOFTWARE_PROJECTS.find((p) => p.flagshipRole === "lead")!;
  const secondarySoftware = SOFTWARE_PROJECTS.filter((p) => p.flagshipRole === "secondary");
  const pwaSoftware = SOFTWARE_PROJECTS.filter((p) => p.flagshipRole === "pwa");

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

      <header className="site-header">
        <div className="f2-container header-inner">
          <div className="header-left">
            <button
              ref={menuBtnRef}
              type="button"
              className="ctrl-btn menu-trigger"
              data-studio-menu
              aria-label="Open studio navigation drawer"
              aria-expanded={drawerOpen}
              aria-controls="studio-drawer"
              onClick={() => setDrawerOpen(true)}
            >
              <MenuIcon size={18} />
              <span className="menu-label">Menu</span>
            </button>
            <a href="#top" className="brand-link">
              <span className="brand-mark" aria-hidden="true" />
              <span className="brand-name">Eugene Leung</span>
              <span className="brand-handle">/ eugmars825</span>
            </a>
          </div>

          <nav className="desktop-nav" aria-label="Primary navigation">
            <a className="nav-link" href="#featured">Featured</a>
            <a className="nav-link" href="#showcase">Showcase</a>
            <a className="nav-link" href="#flagships">Software</a>
            <a className="nav-link" href="#industrial">Industrial</a>
            <a className="nav-link" href="#directory">Index (21)</a>
            <a className="nav-link" href="#background">Background</a>
          </nav>

          <div className="header-actions">
            <a className="nav-link header-gh-link" href="https://github.com/eugmars825">GitHub</a>
            <button
              type="button"
              className="ctrl-btn"
              data-theme-toggle
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
            >
              {theme === "dark" ? <SunIcon size={17} /> : <MoonIcon size={17} />}
              <span className="theme-label">{theme === "dark" ? "Light" : "Dark"}</span>
            </button>
          </div>
        </div>
        <motion.div
          className="scroll-progress-line"
          style={{ scaleX: pageScrollProgress }}
          aria-hidden="true"
        />
      </header>

      {/* Full-Screen Studio Navigation Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            id="studio-drawer"
            className="studio-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Studio navigation menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: easeOut }}
          >
            <div className="f2-container studio-drawer-inner">
              <div className="studio-drawer-top">
                <span className="studio-drawer-brand">EUGENE LEUNG / EUGMARS825</span>
                <button
                  ref={drawerCloseRef}
                  type="button"
                  className="drawer-close-btn"
                  data-drawer-close
                  aria-label="Close studio navigation drawer"
                  onClick={closeDrawer}
                >
                  <CloseIcon size={20} />
                  <span>Close</span>
                </button>
              </div>

              <div className="studio-drawer-body">
                <nav className="studio-drawer-nav" aria-label="Full studio navigation">
                  {DRAWER_LINKS.map((item, idx) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="studio-drawer-link"
                      onMouseEnter={() => setDrawerPreviewIdx(idx)}
                      onFocus={() => setDrawerPreviewIdx(idx)}
                      onClick={() => setDrawerOpen(false)}
                    >
                      <span className="studio-drawer-num tabular-nums">{item.index}</span>
                      <span>{item.label}</span>
                    </a>
                  ))}
                  <a
                    href="https://github.com/eugmars825"
                    className="studio-drawer-link studio-drawer-ext"
                    onClick={() => setDrawerOpen(false)}
                  >
                    <span className="studio-drawer-num tabular-nums">08</span>
                    <span>GITHUB</span>
                  </a>
                </nav>

                <div className="studio-drawer-preview" aria-hidden="true">
                  <div className="studio-drawer-frame">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activeDrawerLink.previewSrc}
                        src={activeDrawerLink.previewSrc}
                        alt=""
                        initial={{ opacity: 0.2, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0.2 }}
                        transition={{ duration: 0.22, ease: easeOut }}
                      />
                    </AnimatePresence>
                  </div>
                  <p className="studio-drawer-meta tabular-nums">{activeDrawerLink.previewMeta}</p>
                </div>
              </div>

              <div className="studio-drawer-foot tabular-nums">
                <span>16 Live Open-Source Sites</span>
                <span>5 Industrial Design Studies</span>
                <span>CSWA 2021 | HKDI / BCU</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <nav className="page-rail" aria-label="Page sections">
        {PAGE_SECTIONS.map((sec) => {
          const isCurrent = activeSectionId === sec.id;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className="page-rail-link tabular-nums"
              data-rail-link={sec.id}
              aria-label={`Jump to ${sec.label}`}
              aria-current={isCurrent ? "location" : undefined}
              title={sec.label}
            >
              {sec.num}
            </a>
          );
        })}
      </nav>

      <main id="main-content">
        {/* Band 0: Clean Monumental Full-Viewport Opening Hero with Ambient Slideshow */}
        <section id="top" className="hero-section">
          <div className="hero-bg-slideshow" aria-hidden="true">
            <AnimatePresence mode="sync">
              <motion.img
                key={activeBgSlide.id}
                src={activeBgSlide.src}
                alt=""
                className="hero-bg-img"
                initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 1.1, ease: easeOut }}
              />
            </AnimatePresence>
            <div className="hero-bg-scrim" />
          </div>

          <div className="f2-container hero-opening">
            <h1 className="hero-title">
              <span>PHYSICAL</span>
              <span>HARDWARE</span>
              <span className="hero-title-mixed">
                <em>open-source</em> SOFTWARE.
              </span>
            </h1>

            <div className="hero-deck">
              <div className="hero-deck-copy">
                <p className="hero-lede">
                  Eugene Leung (eugmars825) designs physical hardware in SolidWorks and KeyShot and builds cross-platform desktop apps, Hong Kong transit and cinema PWAs, and developer tooling.
                </p>
                <div className="hero-cta-row">
                  <a className="btn-primary" href="#featured">Inspect Featured Works</a>
                  <a className="btn-secondary" href="#directory">Browse All 21 Works</a>
                </div>
              </div>

              <div className="hero-deck-stats">
                <dl className="hero-spec-table tabular-nums">
                  <div className="hero-spec-cell">
                    <dt>LIVE SITES</dt>
                    <dd>16</dd>
                  </div>
                  <div className="hero-spec-cell">
                    <dt>HARDWARE STUDIES</dt>
                    <dd>05</dd>
                  </div>
                  <div className="hero-spec-cell">
                    <dt>CAD CERT</dt>
                    <dd>CSWA 2021</dd>
                  </div>
                  <div className="hero-spec-cell">
                    <dt>TRAINING</dt>
                    <dd>HKDI / BCU</dd>
                  </div>
                </dl>
                <div className="hero-bg-controls">
                  <span className="hero-bg-label tabular-nums" data-hero-bg-label>
                    BG 0{bgSlideIdx + 1} / 0{HERO_BG_SLIDES.length} | {activeBgSlide.label}
                  </span>
                  <div className="hero-bg-btns">
                    <button
                      type="button"
                      className="hero-bg-btn"
                      data-hero-bg-toggle
                      aria-pressed={bgPaused}
                      onClick={() => setBgPaused((p) => !p)}
                    >
                      {bgPaused ? "Play BG" : "Pause BG"}
                    </button>
                    <button
                      type="button"
                      className="hero-bg-btn"
                      data-hero-bg-next
                      aria-label="Next hero background slide"
                      onClick={() => setBgSlideIdx((i) => (i + 1) % HERO_BG_SLIDES.length)}
                    >
                      Next
                    </button>
                  </div>
                </div>
                {isStickyScroll && (
                  <p className="hero-scroll-hint tabular-nums">SCROLL TO EXPLORE | 09 PAGES</p>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Band 1: Dedicated Full-Page Featured Works Showcase (4 Scroll-Snapped Stops) */}
        <section
          id="featured"
          ref={featuredRef}
          className={`featured-section${isStickyScroll ? " featured-sticky-active" : ""}`}
        >
          {isStickyScroll && (
            <div className="snap-stops" aria-hidden="true">
              {HERO_SPECIMENS.map((item, idx) => (
                <span
                  key={item.id}
                  className="snap-stop"
                  style={{ top: `calc(var(--page-h) * ${idx})` }}
                />
              ))}
            </div>
          )}
          <div className="featured-stage">
            <div className="f2-container featured-inner" data-hero-specimen>
              <div className="featured-top-bar">
                <p className="section-index tabular-nums" style={{ margin: 0 }}>
                  01 / FEATURED WORKS
                </p>
                <p className="hero-specimen-meta tabular-nums">
                  {activeSpecimen.num} / 0{HERO_SPECIMENS.length} | {activeSpecimen.meta}
                  {isStickyScroll ? " | SCROLL" : ""}
                </p>
              </div>

              <motion.div
                className="featured-media-float"
                style={{ y: featuredMediaY, scale: featuredMediaScale }}
              >
                <div
                  className={`featured-media-canvas${activeSpecimen.id === "envy" ? " is-board" : ""}${activeSpecimen.width / activeSpecimen.height >= 1.8 ? " is-banner" : ""}`}
                >
                  <motion.img
                    key={activeSpecimen.id}
                    src={activeSpecimen.src}
                    alt={activeSpecimen.alt}
                    width={activeSpecimen.width}
                    height={activeSpecimen.height}
                    fetchPriority={specimenIdx === 0 ? "high" : undefined}
                    initial={{ opacity: 0.45, scale: 1.015 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.18, ease: easeOut }}
                  />
                </div>
              </motion.div>

              <div className="featured-caption-bar">
                <div className="featured-caption-copy">
                  <h2 className="featured-specimen-title">{activeSpecimen.title}</h2>
                  <p className="featured-specimen-summary">{activeSpecimen.summary}</p>
                </div>
                {activeSpecimen.kind === "industrial" && activeSpecimen.workId ? (
                  <button
                    type="button"
                    className="btn-primary"
                    data-specimen-action
                    onClick={(e) => openCaseStudy(activeSpecimen.workId!, e.currentTarget)}
                  >
                    Inspect Study
                  </button>
                ) : (
                  <a
                    className="btn-primary"
                    data-specimen-action
                    href={activeSpecimen.href}
                  >
                    Open Live Site
                  </a>
                )}
              </div>

              <div className="hero-progress-wrap" aria-hidden="true">
                <motion.div
                  className="hero-progress-bar"
                  style={{
                    scaleX: isStickyScroll
                      ? featuredProgress
                      : (specimenIdx + 1) / HERO_SPECIMENS.length,
                  }}
                />
              </div>

              <div className="hero-specimen-rail" role="group" aria-label="Featured studio plates">
                {HERO_SPECIMENS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    className="hero-specimen-btn"
                    data-specimen-btn={item.id}
                    aria-pressed={idx === specimenIdx}
                    onClick={() => handleHeroSpecimen(idx)}
                  >
                    <span className="tabular-nums">{item.num}</span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Band 1: Sticky Scroll-Scrubbed Studio Reel */}
        <section
          id="showcase"
          ref={reelRef}
          className={`reel-section${isStickyScroll ? " reel-sticky-active" : ""}`}
        >
          {isStickyScroll && (
            <div className="snap-stops" aria-hidden="true">
              {REEL_ACTS.map((act, idx) => (
                <span
                  key={act.id}
                  className="snap-stop"
                  style={{ top: `calc(var(--page-h) * ${idx})` }}
                />
              ))}
            </div>
          )}
          <div className="reel-stage">
            <div className="f2-container reel-inner">
              <div className="reel-left">
                <div className="reel-progress-wrap" aria-hidden="true">
                  <motion.div
                    className="reel-progress-bar"
                    style={{
                      scaleX: isStickyScroll ? reelProgress : (activeAct + 1) / REEL_ACTS.length,
                    }}
                  />
                </div>

                <div className="reel-chapters-row">
                  <div className="reel-chapters" role="group" aria-label="Showcase chapters">
                    {REEL_ACTS.map((act, idx) => (
                      <button
                        key={act.id}
                        type="button"
                        className="reel-chapter-btn tabular-nums"
                        data-reel-chapter={idx}
                        aria-pressed={activeAct === idx}
                        onClick={() => handleReelChapter(idx)}
                      >
                        {act.num}
                      </button>
                    ))}
                  </div>
                  {isStickyScroll && (
                    <span className="scroll-cue-label tabular-nums">
                      SCROLL 0{activeAct + 1} / 0{REEL_ACTS.length}
                    </span>
                  )}
                </div>

                <motion.div
                  key={currentAct.id}
                  className="reel-copy-block"
                  initial={{ opacity: 0.4, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18, ease: easeOut }}
                >
                  <p className="section-index tabular-nums">{currentAct.eyebrow}</p>
                  <h2 className="reel-headline">{currentAct.headline}</h2>
                  <p className="reel-accent-line">{currentAct.accent}</p>
                  <p className="reel-copy">{currentAct.copy}</p>
                  <p className="reel-spec-tag tabular-nums">{currentAct.specTag}</p>
                  <div className="reel-action-row">
                    {currentAct.actionType === "modal" ? (
                      <button
                        type="button"
                        className="btn-primary"
                        onClick={(e) => openCaseStudy(currentAct.actionTarget, e.currentTarget)}
                      >
                        {currentAct.actionLabel}
                      </button>
                    ) : (
                      <a className="btn-primary" href={currentAct.actionTarget}>
                        {currentAct.actionLabel}
                      </a>
                    )}
                  </div>
                </motion.div>
              </div>

              <div className="reel-right">
                <motion.div
                  className={`reel-plate reel-plate-primary${currentAct.primaryPlate.width / currentAct.primaryPlate.height >= 1.8 ? " is-banner" : ""}`}
                  style={{ y: reelPlateAY, rotate: reelPlateARotate }}
                >
                  <motion.img
                    key={currentAct.primaryPlate.src}
                    src={currentAct.primaryPlate.src}
                    alt={currentAct.primaryPlate.alt}
                    width={currentAct.primaryPlate.width}
                    height={currentAct.primaryPlate.height}
                    loading="lazy"
                    initial={{ opacity: 0.55 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.18, ease: easeOut }}
                  />
                </motion.div>

                <motion.div
                  className={`reel-plate reel-plate-secondary${currentAct.secondaryPlate.width / currentAct.secondaryPlate.height >= 1.8 ? " is-banner" : ""}`}
                  style={{ y: reelPlateBY, rotate: reelPlateBRotate }}
                >
                  <motion.img
                    key={currentAct.secondaryPlate.src}
                    src={currentAct.secondaryPlate.src}
                    alt={currentAct.secondaryPlate.alt}
                    width={currentAct.secondaryPlate.width}
                    height={currentAct.secondaryPlate.height}
                    loading="lazy"
                    initial={{ opacity: 0.55 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.18, ease: easeOut }}
                  />
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Band 2: Full-Bleed Studio Vermilion Craft & Scroll-Driven Accordion Band */}
        <section
          id="craft"
          ref={craftRef}
          className={`vermilion-band${isStickyScroll ? " craft-sticky-active" : ""}`}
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
          <div className="craft-stage">
            <div className="f2-container">
              <div className="vermilion-head">
                <p className="vermilion-index tabular-nums">
                  01B / HOW WORK GETS BUILT{isStickyScroll ? " | SCROLL" : ""}
                </p>
                <h2 className="vermilion-title">THREE WAYS THINGS GET BUILT</h2>
              </div>

              <div className="vermilion-grid">
                <div className="craft-accordion">
                  <div className="craft-progress-wrap" aria-hidden="true">
                    <motion.div
                      className="craft-progress-bar"
                      style={{
                        scaleX: isStickyScroll
                          ? craftProgress
                          : (activeCraftIdx + 1) / CRAFT_ACCORDION.length,
                      }}
                    />
                  </div>
                  {CRAFT_ACCORDION.map((item, idx) => {
                    const isOpen = expandedCraftId === item.id;
                    const panelId = `craft-panel-${item.id}`;
                    return (
                      <div
                        key={item.id}
                        className={`craft-item${isOpen ? " is-open" : ""}`}
                      >
                        <button
                          type="button"
                          className="craft-trigger"
                          data-craft-acc={item.id}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => handleCraftSelect(item.id, idx)}
                        >
                          <span className="craft-trigger-left">
                            <span className="craft-trigger-index tabular-nums">{item.index}</span>
                            <span className="craft-trigger-title">{item.title}</span>
                          </span>
                          <span className="craft-trigger-icon" aria-hidden="true">
                            {isOpen ? <MinusIcon size={20} /> : <PlusIcon size={20} />}
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              id={panelId}
                              className="craft-panel"
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.22, ease: easeOut }}
                            >
                              <div className="craft-panel-inner">
                                <p className="craft-metric tabular-nums">{item.metric}</p>
                                <p className="craft-body">{item.body}</p>
                                <div>
                                  {item.actionType === "modal" ? (
                                    <button
                                      type="button"
                                      className="craft-action-btn"
                                      onClick={(e) => openCaseStudy(item.actionTarget, e.currentTarget)}
                                    >
                                      {item.actionLabel}
                                    </button>
                                  ) : (
                                    <a className="craft-action-btn" href={item.actionTarget}>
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

                <div className="craft-visual-col">
                  <motion.div
                    className={`craft-visual-frame${activeCraftItem.plate.width / activeCraftItem.plate.height >= 1.8 ? " is-banner" : ""}`}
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
                      transition={{ duration: 0.18, ease: easeOut }}
                    />
                  </motion.div>
                  <p className="craft-visual-caption tabular-nums">
                    {activeCraftItem.index} / {activeCraftItem.title} | {activeCraftItem.metric}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Band 3: Interactive Rotated Spec & Material Cloud */}
        <section id="toolkit" ref={toolkitRef} className="band toolkit-band">
          <div className="f2-container">
            <div className="section-header">
              <div>
                <p className="section-index tabular-nums">01C / TOOLCHAIN &amp; MATERIALS</p>
                <h2 className="section-title">Jump by stack or studio discipline</h2>
              </div>
              <p className="section-desc">
                Select any specification stamp below to filter the 21-work ledger directly to matching hardware studies, desktop apps, web PWAs, or plugins.
              </p>
            </div>

            <div className="spec-cloud" role="group" aria-label="Filter portfolio by tool or discipline">
              {SPEC_PILLS.map((pill, idx) => (
                <motion.span
                  key={pill.label}
                  className="spec-pill-drift"
                  style={{ x: idx % 2 === 0 ? pillDriftEven : pillDriftOdd }}
                >
                  <button
                    type="button"
                    className={`spec-pill${pill.shape === "circle" ? " spec-pill-circle" : ""}`}
                    data-spec-pill={pill.label}
                    style={{ ["--pill-tilt" as string]: `${pill.tilt}deg` }}
                    onClick={() => handleSpecPill(pill)}
                  >
                    {pill.label}
                  </button>
                </motion.span>
              ))}
            </div>
          </div>
        </section>

        {/* Band 4: 02 / Software Flagships */}
        <section id="flagships" className="band band-recessed">
          <div className="f2-container">
            <div className="section-header">
              <div>
                <p className="section-index tabular-nums">02 / SOFTWARE FLAGSHIPS</p>
                <h2 className="section-title">Desktop apps &amp; daily-use web tools</h2>
              </div>
              <p className="section-desc">
                Native Windows and macOS utilities alongside fast Hong Kong transit, cinema, and sleep web apps, each shipped with a live site, interactive preview, and full source code.
              </p>
            </div>

            <article className="lead-card">
              <div className="lead-media">
                <img
                  src={leadSoftware.previewSrc}
                  alt={leadSoftware.previewAlt}
                  width={leadSoftware.previewWidth}
                  height={leadSoftware.previewHeight}
                  loading="lazy"
                />
              </div>
              <div className="lead-body">
                <div>
                  <p className="meta-line tabular-nums">
                    {leadSoftware.category} | {leadSoftware.lang} | {leadSoftware.license}
                  </p>
                  <h3 className="lead-title">{leadSoftware.name}</h3>
                  <p className="card-copy">{leadSoftware.desc}</p>
                </div>
                <div className="action-row">
                  <a className="btn-primary" href={leadSoftware.siteUrl}>Open Live Site</a>
                  <a className="btn-secondary" href={leadSoftware.repoUrl}>Source Code</a>
                </div>
              </div>
            </article>

            <div className="secondary-grid">
              {secondarySoftware.map((p) => (
                <article key={p.id} className="flagship-card">
                  <div className="flagship-card-media">
                    <img
                      src={p.previewSrc}
                      alt={p.previewAlt}
                      width={p.previewWidth}
                      height={p.previewHeight}
                      loading="lazy"
                    />
                  </div>
                  <div className="flagship-card-body">
                    <div>
                      <p className="meta-line tabular-nums">
                        {p.category} | {p.lang} | {p.license}
                      </p>
                      <h3 className="flagship-card-title">{p.name}</h3>
                      <p className="card-copy">{p.desc}</p>
                    </div>
                    <div className="action-row">
                      <a className="btn-primary" href={p.siteUrl}>Open Live Site</a>
                      <a className="btn-secondary" href={p.repoUrl}>Source Code</a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="pwa-strip">
              {pwaSoftware.map((p) => (
                <article key={p.id} className="pwa-item">
                  <div>
                    <p className="meta-line tabular-nums">{p.category} | {p.lang}</p>
                    <h3 className="pwa-title">{p.name}</h3>
                    <p className="card-copy">{p.desc}</p>
                  </div>
                  <div className="pwa-links">
                    <a className="inline-link" href={p.siteUrl}>Open PWA</a>
                    <a className="inline-link" href={p.repoUrl}>GitHub</a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Band 5: 03 / Industrial Design Archive */}
        <section id="industrial" className="band">
          <div className="f2-container">
            <div className="section-header">
              <div>
                <p className="section-index tabular-nums">03 / INDUSTRIAL DESIGN ARCHIVE</p>
                <h2 className="section-title">Hardware studies &amp; CAD plates</h2>
              </div>
              <p className="section-desc">
                Selected product design projects from HKDI and Birmingham City University, modeled in SolidWorks and rendered in KeyShot. Open any plate to inspect specifications and gallery views.
              </p>
            </div>

            <div className="archive-grid">
              {INDUSTRIAL_WORKS.map((work) => {
                const lead = work.plates[0];
                const isLead = work.layoutSpan === "lead";
                return (
                  <motion.article
                    key={work.id}
                    className={`plate-card${isLead ? " plate-card-lead" : ""}`}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.28, ease: easeOut }}
                  >
                    <button
                      type="button"
                      className="plate-trigger"
                      data-open-case={work.id}
                      aria-label={`Open case study for ${work.title}`}
                      onClick={(e) => openCaseStudy(work.id, e.currentTarget)}
                    >
                      <img
                        src={lead.src}
                        alt={lead.alt}
                        width={lead.width}
                        height={lead.height}
                        loading="lazy"
                      />
                    </button>
                    <div className="plate-body">
                      <div>
                        <p className="meta-line tabular-nums">
                          {work.index} | {work.year} | {work.context}
                        </p>
                        <h3 className="plate-title">{work.title}</h3>
                        <p className="plate-subtitle">{work.subtitle}</p>
                        <p className="card-copy">{work.summary}</p>
                      </div>
                      <div className="plate-meta-row">
                        <span className="plate-count tabular-nums">
                          {work.plates.length} {work.plates.length === 1 ? "plate" : "plates"}
                        </span>
                        <button
                          type="button"
                          className="btn-secondary"
                          onClick={(e) => openCaseStudy(work.id, e.currentTarget)}
                        >
                          Inspect Study
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Band 6: 04 / Complete 21-Work Index */}
        <section id="directory" ref={directoryRef} className="band band-recessed">
          <div className="f2-container">
            <div className="section-header">
              <div>
                <p className="section-index tabular-nums">04 / COMPLETE INDEX</p>
                <h2 className="section-title">All 21 works in one ledger</h2>
              </div>
              <p className="section-desc">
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
                <span>Filtered from toolchain: <strong>{activePillLabel}</strong></span>
                <button type="button" className="ctrl-btn" onClick={resetFilters}>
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
                <button type="button" className="ctrl-btn" onClick={resetFilters}>
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="dir-list">
                {filtered.map((entry) => (
                  <div key={entry.id} className="dir-row">
                    <div>
                      <div className="dir-title">{entry.name}</div>
                      <div className="dir-meta tabular-nums">{entry.meta}</div>
                    </div>
                    <div className="dir-desc">{entry.desc}</div>
                    <div className="dir-actions">
                      {entry.kind === "industrial" ? (
                        <button
                          type="button"
                          className="btn-secondary"
                          onClick={(e) => openCaseStudy(entry.work.id, e.currentTarget)}
                        >
                          Inspect Study
                        </button>
                      ) : (
                        <>
                          <a className="btn-primary" href={entry.siteUrl}>Website</a>
                          <a className="btn-secondary" href={entry.repoUrl}>GitHub</a>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Band 7: 05 / Practice & Background */}
        <section id="background" className="band band-tight">
          <div className="f2-container">
            <div className="section-header">
              <div>
                <p className="section-index tabular-nums">05 / PRACTICE &amp; BACKGROUND</p>
                <h2 className="section-title">Experience, education &amp; craft</h2>
              </div>
              <p className="section-desc">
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
      </main>

      {/* Band 8: Deep Charcoal Editorial Footer */}
      <footer className="site-footer">
        <div className="f2-container">
          <div className="footer-top">
            <div>
              <p className="footer-eyebrow tabular-nums">EUGENE LEUNG / EUGMARS825</p>
              <p className="footer-billboard">
                HARDWARE
                <br />
                TO CODE.
              </p>
            </div>

            <div className="footer-cols">
              <div>
                <p className="footer-col-title">EXPLORE</p>
                <ul className="footer-col-list">
                  <li><a className="footer-link" href="#showcase">Showcase Reel</a></li>
                  <li><a className="footer-link" href="#craft">How It Gets Built</a></li>
                  <li><a className="footer-link" href="#flagships">Software Flagships</a></li>
                  <li><a className="footer-link" href="#industrial">Industrial Archive</a></li>
                  <li><a className="footer-link" href="#directory">Complete Index (21)</a></li>
                </ul>
              </div>
              <div>
                <p className="footer-col-title">SOURCE</p>
                <ul className="footer-col-list">
                  <li><a className="footer-link" href="https://github.com/eugmars825">GitHub Profile</a></li>
                  <li><a className="footer-link" href="https://github.com/the-shop/mitnc">MITNC-1.0 License</a></li>
                  <li><a className="footer-link" href="https://crossmac.pages.dev/">CrossMac (MIT)</a></li>
                  <li><a className="footer-link" href="/robots.txt">robots.txt</a></li>
                  <li><a className="footer-link" href="#top">Back to top</a></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="footer-bottom tabular-nums">
            <span>16 Live Open-Source Sites | 5 Industrial Design Studies</span>
            <span>Open-source under MITNC-1.0 (CrossMac is MIT).</span>
          </div>
        </div>
      </footer>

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
                  className="ctrl-btn"
                  data-modal-close
                  aria-label="Close case study dialog"
                  onClick={closeCaseStudy}
                >
                  <CloseIcon size={18} />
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
                          className="ctrl-btn"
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
                          className="ctrl-btn"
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
                  <p className="card-copy">{activeWork.brief}</p>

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
