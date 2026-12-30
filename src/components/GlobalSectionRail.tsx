import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

type RailSection = { id: string; label: string; dark: boolean };

/**
 * Site-wide section rail. Watches `[data-rail]` sections in DOM order and
 * shows the current index (01, 02, 03…) plus a hairline scroll progress.
 * Desktop only, pointer-events none, no cursor rules.
 */
export default function GlobalSectionRail() {
  const { pathname } = useLocation();
  const [sections, setSections] = useState<RailSection[]>([]);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const rafRef = useRef(0);

  useEffect(() => {
    let io: IntersectionObserver | null = null;
    let ro: ResizeObserver | null = null;

    const scan = () => {
      const nodes = Array.from(document.querySelectorAll<HTMLElement>("main [data-rail]"));
      setSections(
        nodes.map((n) => ({
          id: n.id || n.dataset.railLabel || "section",
          label: n.dataset.railLabel || n.id || "",
          dark: n.dataset.railTheme === "dark",
        })),
      );
      io?.disconnect();
      if (nodes.length === 0) return;
      // A thin line around the middle of the viewport picks the active section.
      io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const idx = nodes.indexOf(entry.target as HTMLElement);
            if (idx >= 0) setActive(idx);
          }
        },
        { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
      );
      nodes.forEach((n) => io!.observe(n));
    };

    // Cache the document height so scroll frames do not force layout.
    let scrollMax = 0;
    const measureHeight = () => {
      scrollMax = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    };
    const updateProgress = () => {
      rafRef.current = 0;
      setProgress(scrollMax > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollMax)) : 0);
    };
    const onScroll = () => {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(updateProgress);
    };

    // Address-bar resizes fire many resize events: throttle + debounce the DOM scan.
    let resizeTimer = 0;
    const onResize = () => {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = 0;
        measureHeight();
        updateProgress();
      });
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => { measureHeight(); scan(); }, 180);
    };

    const start = window.setTimeout(() => {
      scan();
      measureHeight();
      updateProgress();
      ro = new ResizeObserver(() => { measureHeight(); updateProgress(); });
      ro.observe(document.body);
    }, 80);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      window.clearTimeout(start);
      window.clearTimeout(resizeTimer);
      cancelAnimationFrame(rafRef.current);
      io?.disconnect();
      ro?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [pathname]);

  if (sections.length === 0) return null;

  const current = sections[Math.min(active, sections.length - 1)];
  const index = String(Math.min(active, sections.length - 1) + 1).padStart(2, "0");
  const total = String(sections.length).padStart(2, "0");

  return (
    <aside
      className={`gsr${current?.dark ? " is-dark" : ""}`}
      aria-hidden="true"
      data-cursor="rail"
    >
      <span className="gsr-index">{index}</span>
      <span className="gsr-track">
        <i className="gsr-fill" style={{ transform: `scaleY(${progress})` }} />
      </span>
      <span className="gsr-total">{total}</span>
      <span className="gsr-label">{current?.label}</span>

      <style>{`
        .gsr{
          --ink:#111111; --slate:#5A5D62; --red:#D93829; --ivory:#F6F5F2;
          --rail:var(--ink); --muted:var(--slate);
          position:fixed; right:clamp(16px,2.2vw,40px);
          top:50%; transform:translateY(-50%);
          z-index:45; display:none; flex-direction:column; align-items:center; gap:12px;
          pointer-events:none; user-select:none;
          color:var(--muted);
          font:400 11px var(--font-mono, "Space Mono"), ui-monospace, monospace;
          letter-spacing:.14em; text-transform:uppercase;
          transition:color .4s ease;
        }
        .gsr.is-dark{ --rail:var(--ivory); --muted:rgba(246,245,242,.72); color:var(--muted); }
        .gsr-index{ color:var(--rail); font-size:12px; letter-spacing:.08em; transition:color .4s ease; }
        .gsr-total{ opacity:.6; }
        .gsr-track{
          position:relative; width:1px; height:120px;
          background:color-mix(in srgb, var(--rail) 18%, transparent);
          overflow:hidden;
        }
        .gsr-fill{
          position:absolute; inset:0; background:var(--red);
          transform-origin:top; transform:scaleY(0);
          transition:transform .35s cubic-bezier(.2,.7,.2,1);
        }
        .gsr-label{
          writing-mode:vertical-rl; white-space:nowrap;
          font-size:10px; letter-spacing:.2em; opacity:.75;
        }
        @media (min-width:1100px) and (min-height:600px){
          .gsr{ display:flex; }
        }
        @media (prefers-reduced-motion:reduce){
          .gsr-fill{ transition:none; }
        }
        @media (forced-colors:active){
          .gsr-fill{ background:Highlight; }
        }
      `}</style>
    </aside>
  );
}
