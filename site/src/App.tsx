import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { HeroCanvas, OrbitalProject } from "./components/HeroCanvas";
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from "./components/Icons";

type Theme = "dark" | "light";
const spring = { type: "spring" as const, stiffness: 450, damping: 36, mass: 0.8 };

interface Project {
  id: string;
  name: string;
  category: "Web PWAs" | "Desktop Apps" | "CLI & Security" | "Antigravity Plugins";
  group: 0 | 1 | 2 | 3;
  desc: string;
  siteUrl: string;
  repoUrl: string;
  lang: string;
  license: string;
  featuredSpan?: 6 | 4;
}

const PROJECTS: Project[] = [
  { id: "vela-browser", name: "Vela Browser", category: "Desktop Apps", group: 1, lang: "Rust", license: "MITNC-1.0", featuredSpan: 4,
    desc: "Arc-style ultra-low-RAM cross-platform browser with live Chrome Core and Firefox Gecko switching, Dust Slant UI, and browser migration.",
    siteUrl: "https://eugmars825.github.io/vela-browser/", repoUrl: "https://github.com/eugmars825/vela-browser" },
  { id: "crossmac", name: "CrossMac", category: "Desktop Apps", group: 1, lang: "C++", license: "MIT", featuredSpan: 4,
    desc: "Run Mac .dmg and .zip apps on Windows 10/11: instant Zero-VM native bottles by default, plus a built-in 1-click macOS engine for Swift, AppKit, and Metal apps.",
    siteUrl: "https://eugmars825.github.io/crossmac/", repoUrl: "https://github.com/eugmars825/crossmac" },
  { id: "CamUP", name: "CamUP", category: "Desktop Apps", group: 1, lang: "Python", license: "MITNC-1.0", featuredSpan: 4,
    desc: "Automatic Windows and macOS USB and cloud backup for Insta360, DJI Action, and DCIM cameras to Google Drive, rclone clouds, and NAS.",
    siteUrl: "https://eugmars825.github.io/CamUP/", repoUrl: "https://github.com/eugmars825/CamUP" },
  { id: "transit-eta", name: "Transit ETA", category: "Web PWAs", group: 0, lang: "TypeScript", license: "MITNC-1.0", featuredSpan: 4,
    desc: "Live bus, minibus, rail, tram, and ferry ETAs with a journey planner across Hong Kong and six more cities.",
    siteUrl: "https://eugmars825.github.io/transit-eta/", repoUrl: "https://github.com/eugmars825/transit-eta" },
  { id: "cinema-preview-hk", name: "Cinema Preview HK", category: "Web PWAs", group: 0, lang: "TypeScript", license: "MITNC-1.0", featuredSpan: 4,
    desc: "3D cinema seat sightlines and trailer previews covering 51 Hong Kong venues and 267 houses.",
    siteUrl: "https://eugmars825.github.io/cinema-preview-hk/", repoUrl: "https://github.com/eugmars825/cinema-preview-hk" },
  { id: "STILL", name: "STILL", category: "Web PWAs", group: 0, lang: "TypeScript", license: "MITNC-1.0", featuredSpan: 4,
    desc: "A calm midnight Y2K bedside sleep-audio console built as a Web PWA and Capacitor Android APK.",
    siteUrl: "https://eugmars825.github.io/STILL/", repoUrl: "https://github.com/eugmars825/STILL" },
  { id: "quota-watch-for-ai", name: "Quota Watch for AI", category: "Desktop Apps", group: 1, lang: "Rust", license: "MITNC-1.0",
    desc: "Native Rust desktop AI quota monitor with 26 built-in provider profiles, offline log scanning, and a Windows 11 taskbar bar.",
    siteUrl: "https://eugmars825.github.io/quota-watch-for-ai/", repoUrl: "https://github.com/eugmars825/quota-watch-for-ai" },
  { id: "agent-usage-monitor", name: "Agent Usage Monitor", category: "Desktop Apps", group: 1, lang: "Python", license: "MITNC-1.0",
    desc: "Windows 11 sheer-glass taskbar bar, side notch, and tray monitor for AI coding agent usage and quota limits.",
    siteUrl: "https://eugmars825.github.io/agent-usage-monitor/", repoUrl: "https://github.com/eugmars825/agent-usage-monitor" },
  { id: "gemini-app-delegate-win", name: "gemini-app-delegate-win", category: "CLI & Security", group: 2, lang: "Python", license: "MITNC-1.0 / MIT",
    desc: "Windows & macOS CLI, stdio MCP server, and Antigravity quota-fallback plugin driving the native Gemini desktop app.",
    siteUrl: "https://eugmars825.github.io/gemini-app-delegate-win/", repoUrl: "https://github.com/eugmars825/gemini-app-delegate-win" },
  { id: "anthropic-block", name: "Anthropic Block Kit", category: "CLI & Security", group: 2, lang: "Python", license: "MITNC-1.0",
    desc: "robots.txt, meta tags, Cloudflare WAF expressions, and nftables rules generated weekly from published Anthropic network records.",
    siteUrl: "https://eugmars825.github.io/anthropic-block/", repoUrl: "https://github.com/eugmars825/anthropic-block" },
  { id: "agy-neon-crew", name: "NeonCrew", category: "Antigravity Plugins", group: 3, lang: "Python", license: "MITNC-1.0",
    desc: "8-agent software delivery team coordinating research, design, code, review, QA, deploy prep, releases, and monitoring (/neon-crew).",
    siteUrl: "https://eugmars825.github.io/agy-neon-crew/", repoUrl: "https://github.com/eugmars825/agy-neon-crew" },
  { id: "agy-ux-designer", name: "UX Designer", category: "Antigravity Plugins", group: 3, lang: "PowerShell", license: "MITNC-1.0",
    desc: "Skill and model-decision rule enforcing semantic 60-30-10 color hierarchy and 60fps micro-interaction craft (/ux-designer).",
    siteUrl: "https://eugmars825.github.io/agy-ux-designer/", repoUrl: "https://github.com/eugmars825/agy-ux-designer" },
  { id: "agy-design-systems", name: "Big Tech Design Systems", category: "Antigravity Plugins", group: 3, lang: "PowerShell", license: "MITNC-1.0",
    desc: "Six official layout and spacing specifications (Apple HIG, Material 3, Fluent 2, Carbon, Atlassian, Ant Design) as /ds-* commands.",
    siteUrl: "https://eugmars825.github.io/agy-design-systems/", repoUrl: "https://github.com/eugmars825/agy-design-systems" },
  { id: "agy-motion-design-kit", name: "Motion Design Kit", category: "Antigravity Plugins", group: 3, lang: "PowerShell", license: "MITNC-1.0",
    desc: "15 open-source motion design engines routed into 5 focused /md-* slash commands covering web, Canvas/SVG, video, and Blender 3D.",
    siteUrl: "https://eugmars825.github.io/agy-motion-design-kit/", repoUrl: "https://github.com/eugmars825/agy-motion-design-kit" },
  { id: "agy-ux-toolkit", name: "UX Toolkit", category: "Antigravity Plugins", group: 3, lang: "PowerShell", license: "MITNC-1.0",
    desc: "10 verified 35mm cinema film-grade gradients (40 hex stops) and 10 production React UI primitives as 5 /ux-* commands.",
    siteUrl: "https://eugmars825.github.io/agy-ux-toolkit/", repoUrl: "https://github.com/eugmars825/agy-ux-toolkit" },
];

const CATEGORIES = [
  { id: "all", label: "All (15)", group: "all" as const },
  { id: "Web PWAs", label: "Web PWAs (3)", group: 0 as const },
  { id: "Desktop Apps", label: "Desktop Apps (5)", group: 1 as const },
  { id: "CLI & Security", label: "CLI & Security (2)", group: 2 as const },
  { id: "Antigravity Plugins", label: "Plugins (5)", group: 3 as const },
];

const ORBITAL_DATA: OrbitalProject[] = PROJECTS.map((p) => ({ id: p.id, group: p.group }));

export function App() {
  const [theme, setTheme] = useState<Theme>(() => typeof document !== "undefined" && document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catId, setCatId] = useState("all");
  const [query, setQuery] = useState("");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const menuRef = useRef<HTMLButtonElement>(null);

  useEffect(() => { document.documentElement.setAttribute("data-theme", theme); try { localStorage.setItem("hub-site-theme", theme); } catch {} }, [theme]);
  useEffect(() => { const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && mobileOpen) { setMobileOpen(false); menuRef.current?.focus(); } }; window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey); }, [mobileOpen]);

  const activeGroup = CATEGORIES.find((c) => c.id === catId)?.group ?? "all";
  const featured = PROJECTS.filter((p) => p.featuredSpan);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      if (catId !== "all" && p.category !== catId) return false;
      if (!q) return true;
      return p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || p.lang.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
    });
  }, [catId, query]);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className="site-header">
        <div className="f2-container header-inner">
          <a href="#top" className="brand-link"><span className="brand-index" aria-hidden="true" /><span>eugmars825</span></a>
          <nav className="desktop-nav" aria-label="Primary navigation">
            <a className="nav-link" href="#featured">Featured</a>
            <a className="nav-link" href="#directory">All 15 Projects</a>
            <a className="nav-link" href="https://github.com/eugmars825">GitHub</a>
          </nav>
          <div className="header-actions">
            <button type="button" className="ctrl-btn" data-theme-toggle aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`} onClick={() => setTheme((t) => t === "dark" ? "light" : "dark")}>
              {theme === "dark" ? <SunIcon size={18} /> : <MoonIcon size={18} />}<span className="theme-label">{theme === "dark" ? "Light" : "Dark"}</span>
            </button>
            <button ref={menuRef} type="button" className="ctrl-btn mobile-menu-btn" data-mobile-menu aria-label="Toggle navigation menu" aria-expanded={mobileOpen} onClick={() => setMobileOpen((o) => !o)}>
              {mobileOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
            </button>
          </div>
        </div>
        <AnimatePresence>{mobileOpen && <motion.nav className="mobile-drawer" aria-label="Mobile navigation" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}><a href="#featured" onClick={() => setMobileOpen(false)}>Featured</a><a href="#directory" onClick={() => setMobileOpen(false)}>All 15 Projects</a><a href="https://github.com/eugmars825">GitHub</a></motion.nav>}</AnimatePresence>
      </header>

      <main id="main-content">
        <section id="top" className="hero-section">
          <div className="f2-container f2-grid-12">
            <div className="hero-copy-col">
              <h1 className="hero-title">Tools, desktop apps, and plugins built in the open</h1>
              <p className="hero-lede">15 public projects by eugmars825, each paired with its own dedicated website: Hong Kong daily-life PWAs, Windows and macOS utilities, network exclusion kits, and Antigravity plugins.</p>
              <div className="hero-facts tabular-nums"><span>3 Web PWAs</span><span>5 Desktop Apps</span><span>2 CLI / Security</span><span>5 Plugins</span></div>
            </div>
            <div className="hero-stage-col">
              <HeroCanvas theme={theme} projects={ORBITAL_DATA} hoveredId={hoveredId} activeGroup={activeGroup} />
            </div>
          </div>
        </section>

        <section id="featured" className="band band-alt">
          <div className="f2-container">
            <div className="section-head">
              <h2 className="section-title">Featured Websites</h2>
              <p className="section-desc">Desktop flagships and Hong Kong progressive web apps. Hover or focus any project to highlight its orbital node above.</p>
            </div>
            <div className="flagship-grid">
              {featured.map((p) => (
                <article
                  key={p.id}
                  className={`flag-card ${p.featuredSpan === 6 ? "flag-span-6" : "flag-span-4"}`}
                  onMouseEnter={() => setHoveredId(p.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(p.id)}
                >
                  <div>
                    <div className="flag-cat tabular-nums">{p.category} | {p.lang} | {p.license}</div>
                    <h3 className="flag-title">{p.name}</h3>
                    <p className="flag-desc">{p.desc}</p>
                  </div>
                  <div className="flag-links">
                    <a className="btn-primary" href={p.siteUrl}>Open Site</a>
                    <a className="btn-secondary" href={p.repoUrl}>Source</a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="directory" className="band">
          <div className="f2-container">
            <div className="section-head">
              <h2 className="section-title">Complete Directory (15 Public Projects)</h2>
              <p className="section-desc">Every public repository includes a live GitHub Pages site linked directly below.</p>
            </div>
            <div className="filter-bar">
              <div className="tab-track" role="tablist" aria-label="Project categories">
                {CATEGORIES.map((c) => (
                  <button key={c.id} type="button" role="tab" aria-selected={catId === c.id} className="tab-btn" onClick={() => setCatId(c.id)}>
                    {catId === c.id && <motion.span layoutId="hub-cat-pill" className="tab-pill" transition={spring} />}
                    <span className="tab-label">{c.label}</span>
                  </button>
                ))}
              </div>
              <label htmlFor="hub-search" style={{ margin: 0 }}>
                <span style={{ position: "absolute", left: "-9999px" }}>Search projects</span>
                <input id="hub-search" type="search" className="search-input" placeholder="Search 15 projects..." value={query} onChange={(e) => setQuery(e.target.value)} />
              </label>
            </div>

            {filtered.length === 0 ? (
              <div className="empty-box" data-empty-state>
                <span>No projects match "{query}".</span>
                <button type="button" className="ctrl-btn" onClick={() => { setQuery(""); setCatId("all"); }}>Reset filters</button>
              </div>
            ) : (
              <div className="dir-list">
                {filtered.map((p) => (
                  <div
                    key={p.id}
                    className="dir-row"
                    onMouseEnter={() => setHoveredId(p.id)}
                    onMouseLeave={() => setHoveredId(null)}
                  >
                    <div>
                      <div className="dir-title">{p.name}</div>
                      <div className="dir-meta tabular-nums">{p.category} | {p.lang} | {p.license}</div>
                    </div>
                    <div className="dir-desc">{p.desc}</div>
                    <div className="dir-actions">
                      <a className="btn-primary" href={p.siteUrl}>Website</a>
                      <a className="btn-secondary" href={p.repoUrl}>GitHub</a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="f2-container footer-inner">
          <div>
            Source on <a className="inline-link" href="https://github.com/eugmars825">GitHub</a>. Most projects are licensed under{" "}
            <a className="inline-link" href="https://github.com/the-shop/mitnc">MITNC-1.0</a> (CrossMac is MIT; see each repo for exact license terms).
          </div>
          <div className="footer-links">
            <a className="inline-link" href="/robots.txt">robots.txt</a>
            <a className="inline-link" href="https://github.com/eugmars825">Profile</a>
          </div>
        </div>
      </footer>
    </>
  );
}
