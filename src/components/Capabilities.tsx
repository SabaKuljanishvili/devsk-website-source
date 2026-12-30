import { useEffect, useRef, useState, type CSSProperties } from "react";

/* ── Capabilities ──────────────────────────────────────── */
type Card = {
  id: string; title: string; tools: string[];
  line?: string; note?: string; badge?: string;
};
// Order sets the bento: 7 + 5 on the first row, 5 + 7 on the second.
const CARDS: Card[] = [
  { id: "front", title: "Frontend & UI",
    tools: ["Angular", "React / Next.js", "TypeScript", "Tailwind CSS"],
    line: "Responsive UIs & scheduling apps with live state.",
    note: "Angular scheduling app with recurrence and live metrics." },
  { id: "back", title: "Backend & APIs",
    tools: ["C#", "ASP.NET Core", "Entity Framework Core", "REST", "N-Tier", "Repository pattern"],
    line: "Multi-tier APIs & Dockerized services.",
    note: "N-Tier REST API, deployed with Docker." },
  { id: "data", title: "Data & SQL",
    tools: ["MS SQL Server", "Schema design", "Complex CTE queries"] },
  { id: "lab", title: "Delivery & Lab",
    tools: ["Git", "Docker", "Linux", "Figma", "Postman"],
    badge: "2D lab: Unity physics prototypes",
    note: "Unity 2D physics controller." },
];

function moveSheen(e: React.PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget, b = el.getBoundingClientRect();
  el.style.setProperty("--x", `${e.clientX - b.left}px`);
  el.style.setProperty("--y", `${e.clientY - b.top}px`);
}

export default function Capabilities() {
  const [active, setActive] = useState<string | null>(null);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add("is-in"); io.disconnect(); }
    }, { rootMargin: "0px 0px -15% 0px" });
    if (!reduce.matches && el.getBoundingClientRect().top > window.innerHeight * 0.85) {
      el.classList.add("is-armed");
      io.observe(el);
    }
    // Rough low-end check: swap the blur for a near-solid surface.
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
    if (navigator.hardwareConcurrency <= 4 || (memory !== undefined && memory <= 4))
      el.classList.add("sx-solid");
    return () => { io.disconnect(); };
  }, []);

  return (
    <section
      ref={root}
      id="stack"
      className="sx"
      aria-labelledby="sx-title"
      data-rail
      data-rail-label="Stack"
    >
      <style dangerouslySetInnerHTML={{ __html: STACK_CSS }} />
      <div className="sx-wrap">
        <h2 id="sx-title">Tools chosen for a reason.</h2>
        <div className="sx-bento">
          {CARDS.map((c, i) => (
            <article key={c.id}
              className={`sx-card sx-${c.id}${active === c.id ? " is-active" : ""}`}
              style={{ "--i": i } as CSSProperties}
              onPointerMove={moveSheen}
              data-cursor="stack" data-cursor-label={c.note ? "View" : "Stack"}>
              <h3>
                <i aria-hidden="true" />
                {c.note ? (
                  <button type="button" aria-expanded={active === c.id}
                    onClick={() => setActive((a) => (a === c.id ? null : c.id))}>
                    {c.title}
                    <span className="sx-plus" aria-hidden="true">{active === c.id ? "−" : "+"}</span>
                  </button>
                ) : c.title}
              </h3>
              {c.line && <p className="sx-line">{c.line}</p>}
              <ul aria-label={`${c.title} tools`}>
                {c.tools.map((t) => <li key={t}>{t}</li>)}
              </ul>
              {c.badge && <p className="sx-badge">{c.badge}</p>}
              {c.note && <p className="sx-note">{c.note}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// No cursor rules, so the global cursor stays in charge.
const STACK_CSS = `
.sx{ --ink:#111111; --slate:#5A5D62; --red:#D93829; --line:rgba(17,17,17,.12);
  --display:var(--font-display, "Bodoni Moda"), "Didot", Georgia, serif;
  --body:var(--font-body, "Manrope"), system-ui, sans-serif;
  --mono:var(--font-mono, "Space Mono"), ui-monospace, monospace;
  background:#F6F5F2; color:var(--ink); overflow-x:clip;
  max-width:1400px; margin:0 auto; padding:24px 24px 88px; }
/* matches the Stats row: max-w 1400px, px-6 (24px), md:px-10 (40px) */
@media (min-width:768px){ .sx{ padding-left:40px; padding-right:40px; } }
.sx *{ box-sizing:border-box; margin:0; padding:0; }
.sx-wrap{ width:100%; }
.sx h2{ font:500 clamp(1.75rem,3vw,2.5rem)/1.1 var(--display);
  letter-spacing:-.02em; margin:28px 0 24px; }

.sx-bento{ display:grid; grid-template-columns:repeat(12,minmax(0,1fr)); gap:12px; }
.sx .sx-card{ position:relative; isolation:isolate; overflow:hidden; display:flex; flex-direction:column; align-items:flex-start; gap:14px;
  padding:26px; border:1px solid var(--line); border-radius:2px;
  background:linear-gradient(145deg, rgba(255,255,255,.8), rgba(255,255,255,.2) 55%, rgba(17,17,17,.03)),
             rgba(246,245,242,.58);
  -webkit-backdrop-filter:blur(16px) saturate(130%); backdrop-filter:blur(16px) saturate(130%);
  box-shadow:inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 rgba(17,17,17,.03); }
/* cursor sheen, clipped to its own card */
.sx-card::before{ content:""; position:absolute; inset:0; z-index:-1; pointer-events:none; opacity:0;
  transition:opacity .3s;
  background:radial-gradient(260px circle at var(--x,50%) var(--y,0%), #FFFFFF, transparent 70%); }
@media (hover:hover){ .sx-card:hover::before{ opacity:.9; } }
.sx-front{ grid-column:span 7; } .sx-back{ grid-column:span 5; }
.sx-data{ grid-column:span 5; } .sx-lab{ grid-column:span 7; }
/* active hairline */
.sx-card::after{ content:""; position:absolute; left:0; right:0; top:0; height:1px;
  background:var(--ink); transform:scaleX(0); transform-origin:left; transition:transform .3s; }
.sx-card.is-active::after{ transform:scaleX(1); }
@media (hover:hover){ .sx-card:hover::after{ transform:scaleX(1); } }
.sx-plus{ display:none; }

.sx h3{ display:flex; align-items:center; gap:10px;
  font:500 clamp(1.35rem,2vw,1.7rem)/1.2 var(--display); }
.sx h3 i{ width:6px; height:6px; background:var(--red); }
.sx h3 button{ font:inherit; color:inherit; background:none; border:0; text-align:left; }
.sx h3 button::after{ content:""; position:absolute; inset:0; }
.sx h3 button:focus-visible{ outline:none; }
.sx h3 button:focus-visible::after{ outline:2px solid var(--ink); outline-offset:-5px; }
.sx-line{ font:400 15px/1.45 var(--body); color:var(--slate); }
.sx ul{ list-style:none; display:flex; flex-wrap:wrap; gap:6px; }
.sx li{ padding:4px 9px; border:1px solid var(--line); border-radius:2px;
  font:500 13px/18px var(--body); }
.sx-badge{ font:400 11px/1.4 var(--mono); color:var(--slate);
  border:1px dashed var(--line); border-radius:2px; padding:5px 9px !important; }
.sx-note{ margin-top:auto !important; padding-left:12px !important; border-left:1px solid var(--ink);
  font:400 13px/1.45 var(--body); opacity:0; transition:opacity .25s; }
.sx-card.is-active .sx-note{ opacity:1; }

/* near-solid fallbacks */
.sx.sx-solid .sx-card{ background:rgba(246,245,242,.95); -webkit-backdrop-filter:none; backdrop-filter:none; }
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){
  .sx .sx-card{ background:rgba(246,245,242,.95); }
}
@media (prefers-reduced-transparency:reduce){
  .sx .sx-card{ background:#F6F5F2; -webkit-backdrop-filter:none; backdrop-filter:none; }
}
@media (max-width:860px){
  .sx-bento{ grid-template-columns:minmax(0,1fr); gap:10px; }
  .sx .sx-card{ grid-column:auto; padding:20px; gap:12px; }
}
@media (max-width:768px){
  .sx{ padding:8px 24px 48px; }
  .sx h2{ font-size:1.625rem; margin:18px 0 14px; }
  .sx-bento{ gap:8px; }
  .sx .sx-card{ padding:14px; gap:8px; }
  .sx h3{ align-self:stretch; gap:8px; font-size:1.15rem; }
  .sx h3 button{ flex:1; display:flex; justify-content:space-between; touch-action:manipulation; }
  .sx-plus{ display:block; color:var(--slate); }
  .sx-line{ font-size:13px; line-height:1.35; }
  .sx ul{ gap:4px; }
  .sx li{ padding:2px 7px; font-size:12px; }
  .sx-badge{ font-size:10px; padding:3px 7px !important; }
  .sx-note{ display:none; margin-top:0 !important; }
  .sx-card.is-active .sx-note{ display:block; }
}
/* the ground is flat, so dropping the live blur on touch costs nothing visually */
@media (max-width:768px), (pointer:coarse){
  .sx .sx-card{ -webkit-backdrop-filter:none; backdrop-filter:none; }
}
@media (prefers-reduced-motion:no-preference){
  .sx .sx-card{ transform:translateY(var(--lift,0px));
    transition:opacity .6s, translate .6s, transform .25s ease-out;
    transition-delay:calc(var(--i) * 80ms), calc(var(--i) * 80ms), 0s; }
  @media (hover:hover){ .sx .sx-card:hover{ --lift:-2px; } }
  .sx.is-armed:not(.is-in) .sx-card{ opacity:0; translate:0 16px; }
}
@media (prefers-reduced-motion:reduce){ .sx-note, .sx-card::before, .sx-card::after{ transition:none; } }
`;
