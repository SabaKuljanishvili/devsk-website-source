"use client";

import { useEffect, useRef, useState } from "react";

type Mode = "once" | "always" | "debug";

type Props = {
  /** once: play one time per session. always/debug: play on every load (debug never writes the key). */
  mode?: Mode;
  /** sessionStorage key; bump it to re-show the intro after a redesign. */
  storageKey?: string;
};

const SESSION_KEY = "dk_preloader_seen";

// Timeline (ms from first painted frame):
//   0–650    "DEVSK" rises out of its mask
//   650–1050 dot settles, hairline draws, status label fades in
//   1050–1450 editorial hold
//   1450–2150 curtain lifts (translateY(-100%))
const LIFT_AT = 1450;
const LIFT_DURATION = 700;
const TOTAL = LIFT_AT + LIFT_DURATION;
const SAFETY_MAX = 3200;

type Phase = "playing" | "lifting" | "done";

// URL override for hosted builds: ?dkp=1 (or always/debug) forces the intro and
// never writes the key; ?dkp=0 (or off/skip) skips it.
function forceParam(): "play" | "skip" | null {
  if (typeof window === "undefined") return null;
  try {
    const p = new URLSearchParams(window.location.search).get("dkp");
    if (p === "1" || p === "always" || p === "debug") return "play";
    if (p === "0" || p === "off" || p === "skip") return "skip";
  } catch {
    /* ignore */
  }
  return null;
}

// Decide the first phase synchronously, before the first paint. No effect gate,
// so the curtain is in the very first render. Server render (if any) shows it.
function resolveInitial(mode: Mode, storageKey: string): Phase {
  if (typeof window === "undefined") return "playing";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "done";
  const forced = forceParam();
  if (forced === "skip") return "done";
  if (forced === "play") return "playing";
  if (mode !== "once") return "playing";
  let seen = false;
  try {
    seen = window.sessionStorage.getItem(storageKey) === "1";
  } catch {
    seen = false;
  }
  return mode === "once" && seen ? "done" : "playing";
}

export default function DevskPreloader({ mode = "once", storageKey = SESSION_KEY }: Props) {
  const [phase, setPhase] = useState<Phase>(() => resolveInitial(mode, storageKey));
  const root = useRef<HTMLDivElement>(null);
  const played = useRef(false);
  if (phase === "playing") played.current = true;

  // React owns the curtain now: drop the static boot curtain from index.html.
  useEffect(() => {
    document.getElementById("dk-boot")?.remove();
  }, []);

  // Mark the session seen only after the intro has played. Debug mode and the
  // URL override never write the key, so testing stays repeatable.
  useEffect(() => {
    if (phase !== "done" || !played.current || mode === "debug" || forceParam() === "play") return;
    try {
      window.sessionStorage.setItem(storageKey, "1");
    } catch {
      /* storage blocked — the intro simply plays again next time */
    }
  }, [phase, storageKey, mode]);

  // The overlay is already painted (it rendered on the first commit), so the
  // timeline can start right away. Hard stop timers guard the end.
  useEffect(() => {
    if (phase !== "playing") return;

    const lift = window.setTimeout(() => setPhase("lifting"), LIFT_AT);
    const done = window.setTimeout(() => setPhase("done"), TOTAL + 80);
    const safety = window.setTimeout(() => setPhase("done"), SAFETY_MAX);

    return () => {
      window.clearTimeout(lift);
      window.clearTimeout(done);
      window.clearTimeout(safety);
    };
  }, [phase]);

  // Finish as soon as the curtain transform ends (whichever comes first).
  useEffect(() => {
    if (phase !== "lifting") return;
    const el = root.current;
    if (!el) return;
    const onEnd = (e: TransitionEvent) => {
      if (e.target === el && e.propertyName === "transform") setPhase("done");
    };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onReduce = (e: MediaQueryListEvent) => {
      if (e.matches) setPhase("done");
    };
    el.addEventListener("transitionend", onEnd);
    reduce.addEventListener("change", onReduce);
    return () => {
      el.removeEventListener("transitionend", onEnd);
      reduce.removeEventListener("change", onReduce);
    };
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div
      ref={root}
      className={`dkp${phase === "lifting" ? " is-lift" : ""}`}
      aria-hidden="true"
      role="presentation"
    >
      <style dangerouslySetInnerHTML={{ __html: PRELOADER_CSS }} />
      <div className="dkp-inner">
        <div className="dkp-mark">
          <span className="dkp-mask">
            <span className="dkp-word">DEVSK</span>
          </span>
          <span className="dkp-dot">.</span>
        </div>
        <div className="dkp-bar" aria-hidden="true">
          <span className="dkp-bar-line" />
        </div>
        <span className="dkp-tag">DEVSK Studio · Tbilisi</span>
      </div>
    </div>
  );
}

// No cursor rules here — the site's global custom cursor stays in charge.
const PRELOADER_CSS = `
.dkp{
  --ivory:#F6F5F2; --ink:#111111; --red:#D93829; --slate:#5A5D62;
  position:fixed; inset:0; z-index:80;
  display:grid; place-items:center;
  background:var(--ink); color:var(--ivory);
  overflow:hidden; pointer-events:auto;
  transform:translate3d(0,0,0); will-change:transform;
}
.dkp.is-lift{
  transform:translate3d(0,-100%,0);
  transition:transform ${LIFT_DURATION}ms cubic-bezier(.76,0,.24,1);
  pointer-events:none;
}
.dkp-inner{
  display:flex; flex-direction:column; align-items:center;
  gap:clamp(20px,3.2vh,32px);
  transition:transform ${LIFT_DURATION}ms cubic-bezier(.76,0,.24,1), opacity 260ms linear;
}
.dkp.is-lift .dkp-inner{ transform:translate3d(0,-3rem,0); opacity:0; }
.dkp-mark{
  display:flex; align-items:baseline;
  font:800 clamp(2.75rem,7.5vw,6rem)/1 var(--font-brand, "Syne"), "Syne", sans-serif;
  letter-spacing:-.03em;
}
.dkp-mask{ display:inline-block; overflow:hidden; padding-bottom:.08em; margin-bottom:-.08em; }
.dkp-word{
  display:inline-block;
  transform:translate3d(0,112%,0);
  animation:dkp-rise 650ms cubic-bezier(.16,1,.3,1) 40ms both;
}
.dkp-dot{
  display:inline-block; color:var(--red);
  opacity:0; transform:translate3d(0,.18em,0) scale(.7);
  transform-origin:50% 82%;
  animation:dkp-dot 400ms cubic-bezier(.2,.8,.2,1) 650ms both;
}
.dkp-bar{
  position:relative; width:clamp(220px,32vw,420px); height:1px;
  background:rgba(246,245,242,.14); overflow:hidden;
  opacity:0; animation:dkp-fade 200ms linear 650ms both;
}
.dkp-bar-line{
  position:absolute; inset:0; background:var(--red);
  transform:scaleX(0); transform-origin:left center;
  animation:dkp-line 400ms cubic-bezier(.76,0,.24,1) 650ms both;
}
.dkp-tag{
  font:400 11px/1 var(--font-mono, "Space Mono"), ui-monospace, monospace;
  letter-spacing:.32em; text-transform:uppercase; color:var(--slate);
  opacity:0; animation:dkp-fade 400ms ease-out 780ms both;
}
@keyframes dkp-rise{ from{ transform:translate3d(0,112%,0); } to{ transform:translate3d(0,0,0); } }
@keyframes dkp-dot{ from{ opacity:0; transform:translate3d(0,.18em,0) scale(.7); } to{ opacity:1; transform:translate3d(0,0,0) scale(1); } }
@keyframes dkp-line{ from{ transform:scaleX(0); } to{ transform:scaleX(1); } }
@keyframes dkp-fade{ from{ opacity:0; } to{ opacity:1; } }
@media (prefers-reduced-motion:reduce){
  .dkp{ display:none; }
}
`;
