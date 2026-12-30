"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  /** Play even if this session already showed the preloader (or in dev). */
  force?: boolean;
  /** sessionStorage key; bump it to re-show the intro after a redesign. */
  storageKey?: string;
};

const SESSION_KEY = "dk_preloader_seen";

// Choreography (ms): word rises 0–500, dot settles 340–620, hold 150, curtain lifts 770–1310.
const LIFT_AFTER = 770;
const LIFT_DURATION = 540;

type Phase = "idle" | "playing" | "lifting" | "done";

export default function DevskPreloader({ force = false, storageKey = SESSION_KEY }: Props) {
  const [phase, setPhase] = useState<Phase>("idle");
  const timers = useRef<number[]>([]);
  const root = useRef<HTMLDivElement>(null);
  const played = useRef(false);

  useEffect(() => {
    // Never render during SSR/first paint: decide on the client only, so hydration stays clean.
    if (typeof window === "undefined") return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(storageKey) === "1";
    } catch {
      seen = false;
    }

    // Repeat visits, reduced motion, or deep links (#hash) skip the intro at once.
    if ((seen && !force) || reduce.matches || window.location.hash) {
      setPhase("done");
      return;
    }

    played.current = true;
    setPhase("playing");

    const t1 = window.setTimeout(() => setPhase("lifting"), LIFT_AFTER);
    const t2 = window.setTimeout(() => setPhase("done"), LIFT_AFTER + LIFT_DURATION + 40);
    timers.current.push(t1, t2);

    const onReduce = (e: MediaQueryListEvent) => {
      if (e.matches) setPhase("done");
    };
    reduce.addEventListener("change", onReduce);

    return () => {
      for (const id of timers.current) window.clearTimeout(id);
      timers.current = [];
      reduce.removeEventListener("change", onReduce);
    };
  }, [force, storageKey]);

  // Mark the session seen only after the intro has actually played, so a
  // StrictMode effect re-run (dev) cannot skip it on the first pass.
  useEffect(() => {
    if (phase !== "done" || !played.current) return;
    try {
      window.sessionStorage.setItem(storageKey, "1");
    } catch {
      /* storage blocked — the intro simply plays again next time */
    }
  }, [phase, storageKey]);

  // Unmount as soon as the curtain transform ends (whichever comes first).
  useEffect(() => {
    if (phase !== "lifting") return;
    const el = root.current;
    if (!el) return;
    const onEnd = (e: TransitionEvent) => {
      if (e.target === el && e.propertyName === "transform") setPhase("done");
    };
    el.addEventListener("transitionend", onEnd);
    return () => el.removeEventListener("transitionend", onEnd);
  }, [phase]);

  if (phase === "idle" || phase === "done") return null;

  return (
    <div
      ref={root}
      className={`dkp${phase === "lifting" ? " is-lift" : ""}`}
      aria-hidden="true"
      role="presentation"
    >
      <style dangerouslySetInnerHTML={{ __html: PRELOADER_CSS }} />
      <div className="dkp-inner">
        <span className="dkp-mask">
          <span className="dkp-word">DEVSK</span>
        </span>
        <span className="dkp-dot">.</span>
      </div>
      <span className="dkp-tag">Digital Studio</span>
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
  transition:transform ${LIFT_DURATION}ms cubic-bezier(.77,0,.175,1);
  pointer-events:none;
}
.dkp-inner{
  display:flex; align-items:baseline;
  font:800 clamp(2.5rem,7vw,5.5rem)/1 var(--font-brand, "Syne"), "Syne", sans-serif;
  letter-spacing:-.03em;
  transition:transform ${LIFT_DURATION}ms cubic-bezier(.77,0,.175,1);
}
.dkp.is-lift .dkp-inner{ transform:translate3d(0,-2.5rem,0); }
.dkp-mask{ display:inline-block; overflow:hidden; padding-bottom:.08em; margin-bottom:-.08em; }
.dkp-word{
  display:inline-block;
  transform:translate3d(0,112%,0);
  animation:dkp-rise 500ms cubic-bezier(.16,1,.3,1) forwards;
}
.dkp-dot{
  display:inline-block; color:var(--red);
  opacity:0; transform:translate3d(0,.18em,0) scale(.72);
  transform-origin:50% 80%;
  animation:dkp-dot 280ms cubic-bezier(.2,.7,.2,1) 340ms forwards;
}
.dkp-tag{
  position:absolute; left:50%; bottom:clamp(28px,7vh,64px);
  transform:translateX(-50%);
  font:400 11px var(--font-mono, "Space Mono"), ui-monospace, monospace;
  letter-spacing:.32em; text-transform:uppercase; color:var(--slate);
  opacity:0; animation:dkp-tag 320ms ease-out 420ms forwards;
  transition:opacity 180ms linear;
}
.dkp.is-lift .dkp-tag{ opacity:0; }
@keyframes dkp-rise{ to{ transform:translate3d(0,0,0); } }
@keyframes dkp-dot{ to{ opacity:1; transform:translate3d(0,0,0) scale(1); } }
@keyframes dkp-tag{ to{ opacity:1; } }
@media (prefers-reduced-motion:reduce){
  .dkp{ display:none; }
}
`;
