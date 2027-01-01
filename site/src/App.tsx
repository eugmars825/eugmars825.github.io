import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { HeroCanvas, OrbitalWork } from "./components/HeroCanvas";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  MenuIcon,
  MoonIcon,
  SunIcon,
} from "./components/Icons";
import {
  CREDENTIALS,
  EDUCATION,
  EXPERIENCE,
  INDUSTRIAL_WORKS,
  IndustrialWork,
  SKILL_GROUPS,
  SOFTWARE_PROJECTS,
} from "./data/portfolio";

type Theme = "dark" | "light";
type FilterId = "all" | "industrial" | "Desktop Apps" | "Web PWAs" | "CLI & Security" | "Antigravity Plugins";

const spring = { type: "spring" as const, stiffness: 450, damping: 36, mass: 0.8 };
const easeOut = [0.22, 1, 0.36, 1] as const;

const FILTER_TABS: { id: FilterId; label: string; group: number | "all" }[] = [
  { id: "all", label: "All (20)", group: "all" },
  { id: "industrial", label: "Industrial (5)", group: 4 },
  { id: "Desktop Apps", label: "Desktop (5)", group: 1 },
  { id: "Web PWAs", label: "PWAs (3)", group: 0 },
  { id: "CLI & Security", label: "CLI (2)", group: 2 },
  { id: "Antigravity Plugins", label: "Plugins (5)", group: 3 },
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

const ORBITAL_WORKS: OrbitalWork[] = ALL_ENTRIES.map((e) => ({ id: e.id, group: e.group }));

export function App() {
  const [theme, setTheme] = useState<Theme>(() =>
    typeof document !== "undefined" && document.documentElement.getAttribute("data-theme") === "light"
      ? "light"
      : "dark"
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const [filterId, setFilterId] = useState<FilterId>("all");
  const [query, setQuery] = useState("");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activeWorkId, setActiveWorkId] = useState<string | null>(null);
  const [plateIdx, setPlateIdx] = useState(0);
  const [imgLoadError, setImgLoadError] = useState(false);

  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const modalTriggerRef = useRef<HTMLButtonElement | null>(null);
  const modalCloseRef = useRef<HTMLButtonElement>(null);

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
        } else if (mobileOpen) {
          setMobileOpen(false);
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
  }, [activeWork, mobileOpen]);

  useEffect(() => {
    if (activeWork) {
      modalCloseRef.current?.focus();
    }
  }, [activeWork]);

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

  const activeGroup = FILTER_TABS.find((t) => t.id === filterId)?.group ?? "all";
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
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <header className="site-header">
        <div className="f2-container header-inner">
          <a href="#top" className="brand-link">
            <span className="brand-mark" aria-hidden="true" />
            <span className="brand-name">Eugene Leung</span>
            <span className="brand-handle">/ eugmars825</span>
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            <a className="nav-link" href="#flagships">Software</a>
            <a className="nav-link" href="#industrial">Industrial Design</a>
            <a className="nav-link" href="#directory">Index (20)</a>
            <a className="nav-link" href="#background">Background</a>
            <a className="nav-link" href="https://github.com/eugmars825">GitHub</a>
          </nav>

          <div className="header-actions">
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
            <button
              ref={menuBtnRef}
              type="button"
              className="ctrl-btn mobile-menu-btn"
              data-mobile-menu
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((o) => !o)}
            >
              {mobileOpen ? <CloseIcon size={19} /> : <MenuIcon size={19} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              className="mobile-drawer"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: easeOut }}
            >
              <a href="#flagships" onClick={() => setMobileOpen(false)}>Software Flagships</a>
              <a href="#industrial" onClick={() => setMobileOpen(false)}>Industrial Design</a>
              <a href="#directory" onClick={() => setMobileOpen(false)}>Complete Index (20)</a>
              <a href="#background" onClick={() => setMobileOpen(false)}>Background</a>
              <a href="https://github.com/eugmars825">GitHub</a>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main id="main-content">
        {/* Hero */}
        <section id="top" className="hero-section">
          <div className="f2-container hero-grid">
            <div className="hero-copy-col">
              <h1 className="hero-title">
                Physical hardware and <em>open-source</em> software.
              </h1>
              <p className="hero-lede">
                Eugene Leung (eugmars825) is a product designer and builder working between industrial CAD prototyping in SolidWorks and KeyShot and cross-platform desktop apps, Hong Kong web PWAs, and developer tooling.
              </p>
              <div className="hero-cta-row">
                <a className="btn-primary" href="#industrial">Inspect Industrial Archive</a>
                <a className="btn-secondary" href="#directory">Browse All 20 Works</a>
              </div>
              <div className="hero-specs tabular-nums">
                <span>15 Live Open-Source Sites</span>
                <span>5 Industrial Design Studies</span>
                <span>CSWA 2021</span>
                <span>HKDI / BCU</span>
              </div>
            </div>

            <div className="hero-stage-col">
              <HeroCanvas
                theme={theme}
                works={ORBITAL_WORKS}
                hoveredId={hoveredId}
                activeGroup={activeGroup}
              />
            </div>
          </div>
        </section>

        {/* 01 / Software Flagships */}
        <section id="flagships" className="band band-recessed">
          <div className="f2-container">
            <div className="section-header">
              <div>
                <p className="section-index tabular-nums">01 / SOFTWARE FLAGSHIPS</p>
                <h2 className="section-title">Desktop apps &amp; daily-use web tools</h2>
              </div>
              <p className="section-desc">
                Native Windows and macOS utilities alongside fast Hong Kong transit, cinema, and sleep web apps, each shipped with a live site, interactive preview, and full source code.
              </p>
            </div>

            <article
              className="lead-card"
              onMouseEnter={() => setHoveredId(leadSoftware.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="lead-media">
                <img
                  src={leadSoftware.previewSrc}
                  alt={leadSoftware.previewAlt}
                  width={leadSoftware.previewWidth}
                  height={leadSoftware.previewHeight}
                  fetchPriority="high"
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
                <article
                  key={p.id}
                  className="flagship-card"
                  onMouseEnter={() => setHoveredId(p.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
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
                <article
                  key={p.id}
                  className="pwa-item"
                  onMouseEnter={() => setHoveredId(p.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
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

        {/* 02 / Industrial Design Archive */}
        <section id="industrial" className="band">
          <div className="f2-container">
            <div className="section-header">
              <div>
                <p className="section-index tabular-nums">02 / INDUSTRIAL DESIGN ARCHIVE</p>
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
                    onMouseEnter={() => setHoveredId(work.id)}
                    onMouseLeave={() => setHoveredId(null)}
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

        {/* 03 / Complete 20-Work Index */}
        <section id="directory" className="band band-recessed">
          <div className="f2-container">
            <div className="section-header">
              <div>
                <p className="section-index tabular-nums">03 / COMPLETE INDEX</p>
                <h2 className="section-title">All 20 works in one ledger</h2>
              </div>
              <p className="section-desc">
                Filter across industrial design studies, desktop apps, web PWAs, CLI security tools, and Antigravity plugins.
              </p>
            </div>

            <figure className="directory-cover-plate">
              <img
                src="./media/directory-mono-cover.webp"
                alt="Editorial two-ink print cover in charcoal and signal red on pale beige paper reading Complete Index, 03, EUGMARS825 / 20 WORKS, 2019-2026 alongside a halftone drafting compass arc"
                width={1344}
                height={756}
                loading="lazy"
              />
              <figcaption className="directory-cover-caption">
                <span>Editorial print plate | Charcoal (#30343A) + Signal Red (#C83232) on Pale Beige (#F5F1E8)</span>
                <span className="tabular-nums">Plate 03 / Index</span>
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
                    onClick={() => setFilterId(t.id)}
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
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
            </div>

            <p className="dir-count-line tabular-nums" aria-live="polite">
              Showing {filtered.length} of {ALL_ENTRIES.length} works
            </p>

            {filtered.length === 0 ? (
              <div className="empty-box" data-empty-state>
                <p>No works match "{query}" in the selected discipline.</p>
                <button
                  type="button"
                  className="ctrl-btn"
                  onClick={() => {
                    setQuery("");
                    setFilterId("all");
                  }}
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="dir-list">
                {filtered.map((entry) => (
                  <div
                    key={entry.id}
                    className="dir-row"
                    onMouseEnter={() => setHoveredId(entry.id)}
                    onMouseLeave={() => setHoveredId(null)}
                  >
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

        {/* 04 / Practice & Background */}
        <section id="background" className="band band-tight">
          <div className="f2-container">
            <div className="section-header">
              <div>
                <p className="section-index tabular-nums">04 / PRACTICE &amp; BACKGROUND</p>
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

      <footer className="site-footer">
        <div className="f2-container footer-inner">
          <div>
            Eugene Leung (eugmars825). Open-source projects on{" "}
            <a className="inline-link" href="https://github.com/eugmars825">GitHub</a> under{" "}
            <a className="inline-link" href="https://github.com/the-shop/mitnc">MITNC-1.0</a>{" "}
            (CrossMac is MIT).
          </div>
          <div className="footer-links">
            <a className="inline-link" href="/robots.txt">robots.txt</a>
            <a className="inline-link" href="https://github.com/eugmars825">Profile</a>
            <a className="inline-link" href="#top">Back to top</a>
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
                  <div className="modal-img-wrap">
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
                    <p className="modal-caption">{activePlate.caption}</p>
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
    </>
  );
}
