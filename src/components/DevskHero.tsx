import { useEffect, useRef } from "react";

/* ── Tune the water here ───────────────────────────────── */
const WAVE = {
  speed: 0.11,     // ambient drift
  current: 0.42,   // strength of the red current (0–0.6)
  caustic: 0.16,   // brightness of the light lines
  ripple: 0.022,   // cursor distortion depth
  inertia: 4.5,    // lower = heavier, laggier water
  maxDpr: 1.25,    // GPU budget
};
const TILT = { max: 7, stiffness: 90, damping: 16 }; // degrees / spring

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }`;
const FRAG = `
precision mediump float;
uniform vec2 res, mouse;
uniform float t, energy, uCurrent, uCaustic, uRipple;

float surf(vec2 p){
  float h = 0.;
  h += sin(p.x*2.1 + t*1.3 + sin(p.y*1.7 - t));
  h += sin(p.y*2.8 - t*1.1 + sin(p.x*2.3 + t*.7));
  h += sin((p.x+p.y)*1.6 + t*.8);
  return h/3.;
}
void main(){
  vec2 uv = gl_FragCoord.xy/res;
  float a = res.x/res.y;
  vec2 p = vec2(uv.x*a, uv.y);
  vec2 m = vec2(mouse.x*a, mouse.y);
  vec2 d = p - m;
  float r = length(d);
  float wake = sin(r*42. - t*38.) * exp(-r*6.) * energy;
  p += normalize(d + 1e-4) * wake * uRipple;
  p += vec2(surf(p*1.4), surf(p.yx*1.4 + 3.)) * .09;

  vec3 ivory = vec3(.965,.961,.949);
  vec3 sand  = vec3(.918,.898,.863);
  vec3 red   = vec3(.851,.220,.161);

  float h = surf(p*2.2);
  vec3 col = mix(ivory, sand, smoothstep(-.35,.75,h));

  float flank = smoothstep(.18,.5,abs(uv.x-.5));
  float path = .31 + .27*pow(uv.x,2.) + .07*sin(p.x*2.4 + t*1.2) + .04*h;
  float band = exp(-pow((p.y-path)*5., 2.));
  col = mix(col, red, band * uCurrent * (.55 + .45*surf(p*3.1+7.)) * (1. + .2*flank));
  float haze = flank * exp(-pow((uv.y-.52)*2.6, 2.));
  col = mix(col, red, haze * .07 * (.7 + .3*h));

  float c = 1. - abs(surf(p*3.6) - surf(p*3.1 + 4.));
  col += pow(clamp(c,0.,1.), 14.) * uCaustic * (.4 + band + .5*flank);
  col += wake * .035;

  // keep the water calm behind the headline
  float calm = 1. - smoothstep(.12,.55, length((uv-vec2(.5,.56))*vec2(1.,1.5)));
  col = mix(col, ivory, calm*.55);
  // premultiplied alpha: fully clear at the bottom edge, so the page ground shows
  float fade = smoothstep(0., .22, uv.y);
  gl_FragColor = vec4(col*fade, fade);
}`;

type Props = {
  lines?: [string, string];
  subcopy?: string;
  bookHref?: string;
  startHref?: string;
  workHref?: string;
};

export default function DevskHero({
  lines = ["Built to convert.", "Made to outlast."],
  subcopy = "Fast, modern websites that turn visitors into customers.",
  startHref = "#contact",
  workHref = "#work",
}: Props) {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const block = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const cv = canvas.current;
    const head = block.current;
    if (!el || !cv || !head) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touch = window.matchMedia("(max-width: 768px), (hover: none), (pointer: coarse)");
    const inks = Array.from(head.querySelectorAll<HTMLElement>(".dk-ink"));

    // WebGL setup. If anything fails, the CSS backdrop stays visible.
    let gl: WebGLRenderingContext | null = null;
    try {
      gl = cv.getContext("webgl", {
        alpha: true,
        premultipliedAlpha: true,
        antialias: false,
        powerPreference: "low-power",
      });
    } catch {
      gl = null;
    }
    let prog: WebGLProgram | null = null;
    let buf: WebGLBuffer | null = null;
    const U: Record<string, WebGLUniformLocation | null> = {};
    if (gl) {
      try {
        prog = gl.createProgram();
        for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
          const s = gl.createShader(type);
          if (!s || !prog) throw new Error("shader");
          gl.shaderSource(s, src);
          gl.compileShader(s);
          if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error("shader compile");
          gl.attachShader(prog, s);
          gl.deleteShader(s);
        }
        gl.linkProgram(prog);
        if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
          gl.useProgram(prog);
          buf = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, buf);
          gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
          const loc = gl.getAttribLocation(prog, "p");
          gl.enableVertexAttribArray(loc);
          gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
          for (const n of ["res", "mouse", "t", "energy", "uCurrent", "uCaustic", "uRipple"])
            U[n] = gl.getUniformLocation(prog, n);
          gl.uniform1f(U.uCurrent, WAVE.current);
          gl.uniform1f(U.uCaustic, WAVE.caustic);
          gl.uniform1f(U.uRipple, WAVE.ripple);
        } else prog = null;
      } catch {
        prog = null;
      }
    }
    if (!gl || !prog) el.classList.add("is-fallback");

    const mouse = { x: 0.7, y: 0.3, tx: 0.7, ty: 0.3 };
    const tilt = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 };
    let energy = 0, time = 8, last = 0, raf = 0, visible = true;
    let scrolled = 0, current = WAVE.current;

    const draw = () => {
      if (!gl || !prog || gl.isContextLost()) return;
      gl.uniform2f(U.res, cv.width, cv.height);
      gl.uniform2f(U.mouse, mouse.x, mouse.y);
      gl.uniform1f(U.t, time + (reduce.matches ? 0 : scrolled * 2.5));
      gl.uniform1f(U.uCurrent, current);
      gl.uniform1f(U.energy, energy);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const frame = (now: number) => {
      // 30fps is plenty for slow water, and saves battery on phones.
      if (touch.matches && last && now - last < 32) { raf = requestAnimationFrame(frame); return; }
      const dt = Math.min((now - (last || now)) / 1000, 0.05);
      last = now;
      time += dt * WAVE.speed * 6;
      const ease = 1 - Math.exp(-WAVE.inertia * dt);
      mouse.x += (mouse.tx - mouse.x) * ease;
      mouse.y += (mouse.ty - mouse.y) * ease;
      energy *= Math.exp(-1.6 * dt);
      current = WAVE.current;
      if (touch.matches) {
        // A wandering source stands in for the pointer; the red current breathes.
        mouse.tx = 0.5 + 0.34 * Math.sin(time * 0.37);
        mouse.ty = 0.34 + 0.18 * Math.sin(time * 0.53 + 1.4);
        energy = 0.2 + 0.08 * Math.sin(time * 0.8);
        current = WAVE.current * (1 + 0.18 * Math.sin(time * 0.9) + 0.15 * scrolled);
        tilt.tx = 0; tilt.ty = 0;
      }

      for (const k of ["x", "y"] as const) {
        const v = k === "x" ? "vx" : "vy";
        const target = k === "x" ? tilt.tx : tilt.ty;
        tilt[v] += (target - tilt[k]) * TILT.stiffness * dt;
        tilt[v] *= Math.exp(-TILT.damping * dt);
        tilt[k] += tilt[v] * dt;
      }
      // Drop the transform at rest so the type stays razor sharp.
      const still = Math.abs(tilt.x) < 0.04 && Math.abs(tilt.y) < 0.04;
      head.style.transform = still ? "none" : `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`;

      draw();
      raf = requestAnimationFrame(frame);
    };

    const stop = () => { cancelAnimationFrame(raf); raf = 0; last = 0; };
    const sync = () => {
      stop();
      if (reduce.matches) {
        head.style.transform = "none";
        energy = 0;
        current = WAVE.current;
        draw();
      } else if (visible && !document.hidden) raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      if (reduce.matches || touch.matches) return;
      const b = el.getBoundingClientRect();
      const nx = (e.clientX - b.left) / b.width;
      const ny = (e.clientY - b.top) / b.height;
      energy = Math.min(1, energy + Math.hypot(nx - mouse.tx, 1 - ny - mouse.ty) * 3);
      mouse.tx = nx;
      mouse.ty = 1 - ny;
      if (e.pointerType === "mouse") {
        tilt.ty = (nx - 0.5) * 2 * TILT.max;
        tilt.tx = (0.5 - ny) * 2 * TILT.max;
      }
      for (const ink of inks) {
        const r = ink.getBoundingClientRect();
        ink.style.setProperty("--mx", `${e.clientX - r.left}px`);
        ink.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
    };
    const onLeave = () => { tilt.tx = 0; tilt.ty = 0; };

    const ro = new ResizeObserver(() => {
      if (!cv.clientWidth || !cv.clientHeight) return;
      const dpr = Math.min(window.devicePixelRatio || 1, touch.matches ? 1 : WAVE.maxDpr);
      cv.width = Math.round(cv.clientWidth * dpr);
      cv.height = Math.round(cv.clientHeight * dpr);
      gl?.viewport(0, 0, cv.width, cv.height);
      draw();
    });
    ro.observe(cv);
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; el.classList.toggle("is-off", !visible); sync(); });
    io.observe(el);

    // Safe context loss: hide the canvas and show the CSS fallback.
    const onLost = (e: Event) => {
      e.preventDefault();
      el.classList.add("is-fallback");
      stop();
    };
    const onRestored = () => {
      el.classList.remove("is-fallback");
      ro.disconnect();
      ro.observe(cv);
      sync();
    };

    // Passive + rAF throttled: one layout read per frame at most.
    let sraf = 0;
    const measure = () => {
      sraf = 0;
      const b = el.getBoundingClientRect();
      scrolled = b.height ? Math.min(1, Math.max(0, -b.top / b.height)) : 0;
      el.style.setProperty("--scroll", String(scrolled));
    };
    const onScroll = () => {
      if (sraf) return;
      sraf = requestAnimationFrame(measure);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    cv.addEventListener("webglcontextlost", onLost);
    cv.addEventListener("webglcontextrestored", onRestored);
    document.addEventListener("visibilitychange", sync);
    reduce.addEventListener("change", sync);
    sync();

    return () => {
      stop(); ro.disconnect(); io.disconnect();
      cancelAnimationFrame(sraf);
      window.removeEventListener("scroll", onScroll);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      cv.removeEventListener("webglcontextlost", onLost);
      cv.removeEventListener("webglcontextrestored", onRestored);
      document.removeEventListener("visibilitychange", sync);
      reduce.removeEventListener("change", sync);
      gl?.deleteBuffer(buf);
      gl?.deleteProgram(prog);
    };
  }, []);

  return (
    <section
      ref={root}
      id="top"
      className="dk-hero"
      data-rail
      data-rail-label="Hero"
      aria-label="Hero"
    >
      <style dangerouslySetInnerHTML={{ __html: HERO_CSS }} />
      <canvas ref={canvas} className="dk-water" aria-hidden="true" />

      <div className="dk-stage">
        <div className="dk-persp">
          <div ref={block} className="dk-block">
            <h1 aria-label={lines.join(" ")}>
              {lines.map((line) => (
                <span key={line} className="dk-line" aria-hidden="true">
                  <span className="dk-depth">{line}</span>
                  <span className="dk-ink">{line}</span>
                </span>
              ))}
            </h1>
          </div>
        </div>
        {subcopy && <p>{subcopy}</p>}
        <div className="dk-actions">
          <a href={startHref} className="dk-start" data-cursor="hero" data-cursor-label="Start">
            Start a project
          </a>
          <a href={workHref} className="dk-work" data-cursor="hero" data-cursor-label="Work">
            See the work
          </a>
        </div>
      </div>
    </section>
  );
}

// No cursor rules, so the global cursor stays in charge.
const HERO_CSS = `
.dk-home{
  --ivory:#F6F5F2; --sand:#EAE5DC; --ink:#111111; --slate:#5A5D62; --red:#D93829;
  --display:var(--font-display, "Bodoni Moda"), "Didot", Georgia, serif;
  --body:var(--font-body, "Manrope"), system-ui, sans-serif;
  --mono:var(--font-mono, "Space Mono"), ui-monospace, monospace;
  background:var(--ivory); overflow-x:clip;
}
@property --glow { syntax: "<length>"; inherits: false; initial-value: 0px; }
.dk-hero{
  --ivory:#F6F5F2; --sand:#EAE5DC; --ink:#111111; --slate:#5A5D62; --red:#D93829;
  --display:var(--font-display, "Bodoni Moda"), "Didot", Georgia, serif;
  --body:var(--font-body, "Manrope"), system-ui, sans-serif;
  --mono:var(--font-mono, "Space Mono"), ui-monospace, monospace;
  position:relative; isolation:isolate; display:flex; flex-direction:column;
  min-height:100vh; min-height:100svh; color:var(--ink);
  overflow-x:clip; contain:layout paint;
  /* every layer ends in plain ivory at the bottom edge */
  background:radial-gradient(70% 28% at 85% 62%, rgba(217,56,41,.14), transparent 70%),
             linear-gradient(180deg, var(--ivory), var(--sand) 45%, var(--ivory) 80%);
}
.dk-hero.is-fallback{
  background:radial-gradient(60% 40% at 70% 30%, rgba(217,56,41,.10), transparent 70%),
             radial-gradient(80% 50% at 20% 80%, rgba(234,229,220,.9), transparent 70%),
             linear-gradient(180deg, var(--ivory), var(--sand) 45%, var(--ivory) 80%);
}
.dk-hero.is-fallback .dk-water{ display:none; }
.dk-hero *{ box-sizing:border-box; margin:0; }
.dk-water{ position:absolute; inset:0; width:100%; height:100%; z-index:-1; }
.dk-hero a{ color:inherit; text-decoration:none; }
.dk-hero a:focus-visible{ outline:2px solid var(--red); outline-offset:4px; }
.dk-stage{ flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center;
  text-align:center; gap:clamp(20px,4vh,40px); padding:clamp(120px,18vh,180px) 24px clamp(64px,12vh,128px); }
@media (min-width:1100px) and (min-height:600px){ .dk-stage{ padding-inline:clamp(64px,6vw,96px); } }
.dk-persp{ perspective:1100px; width:100%; min-width:0; overflow-x:clip; }
.dk-block{ transform-style:preserve-3d; }
.dk-hero h1{ font:500 clamp(2.25rem, min(10vw,15svh), 8rem)/1 var(--display);
  font-optical-sizing:auto; letter-spacing:-.035em; }
.dk-line{ display:block; position:relative; white-space:nowrap; transform-style:preserve-3d; }
.dk-line > span{ display:block; padding:0 .04em .08em; }
.dk-depth{ position:absolute; inset:0; color:rgba(90,93,98,.13); transform:translateZ(-48px);
  user-select:none; pointer-events:none; }
.dk-ink{ position:relative; --glow:0px; transition:--glow .6s cubic-bezier(.2,.7,.2,1);
  color:transparent; -webkit-background-clip:text; background-clip:text;
  background-image:radial-gradient(circle var(--glow) at var(--mx,50%) var(--my,50%),
    var(--red) 0%, #9E3324 48%, var(--ink) 100%);
  background-color:var(--ink); }
@media (min-width:769px) and (hover:hover) and (pointer:fine){ .dk-block h1:hover .dk-ink{ --glow:380px; } }
.dk-hero p{ font:400 clamp(15px,1.3vw,18px)/1.5 var(--body); color:var(--slate); max-width:46ch; }
.dk-actions{ display:flex; flex-wrap:wrap; justify-content:center; align-items:center; gap:28px;
  font:400 13px var(--mono); letter-spacing:.1em; text-transform:uppercase; }
.dk-hero .dk-start{ background:var(--ink); color:var(--ivory); padding:18px 30px; transition:background .25s; }
.dk-hero .dk-start:hover{ background:var(--red); }
.dk-work{ border-bottom:1px solid currentColor; padding:6px 0; }
.dk-work:hover{ color:var(--red); }
/* touch: the ink sweeps by itself. 9s loop = 7.2s pass + 1.8s rest */
@media (max-width:768px) and (prefers-reduced-motion:no-preference),
       (hover:none) and (prefers-reduced-motion:no-preference),
       (pointer:coarse) and (prefers-reduced-motion:no-preference){
  .dk-ink{ transition:none;
    background-image:linear-gradient(105deg, var(--ink) 36%, #9E3324 45%, var(--red) 50%,
      #9E3324 55%, var(--ink) 64%);
    background-size:300% 100%; background-position:100% 0;
    animation:dk-sweep 9s cubic-bezier(.45,0,.55,1) infinite; }
  .dk-line + .dk-line .dk-ink{ animation-delay:.8s; }
  .dk-hero.is-off .dk-ink{ animation-play-state:paused; }
  @keyframes dk-sweep{ 0%{ background-position:100% 0; } 80%, 100%{ background-position:0% 0; } }
}
@media (max-width:768px){
  .dk-hero{ min-height:84vh; min-height:min(84svh,700px); }
  .dk-stage{ justify-content:center; align-items:center; text-align:center;
    gap:clamp(18px, 3.2svh, 28px); padding:16px 16px clamp(48px, 10svh, 88px); }
  .dk-persp{ width:calc(100% + 32px); margin-inline:-16px; }
  .dk-hero h1{ font-size:clamp(2.65rem, 12.6vw, 4.25rem); line-height:0.98; letter-spacing:-0.03em; }
  .dk-hero p{ font-size:14px; max-width:32ch; }
  .dk-actions{ gap:16px; font-size:11px; }
  .dk-hero .dk-start{ padding:13px 20px; }
  .dk-work{ padding:10px 0; }
}
@media (max-width:375px){
  .dk-hero h1{ font-size:clamp(2.3rem, 11.4vw, 3.1rem); }
}
@media (prefers-reduced-motion:reduce){
  .dk-depth{ display:none; }
  .dk-ink{ transition:none; }
}
@media (forced-colors:active){ .dk-ink{ color:CanvasText; background:none; } .dk-depth{ display:none; } }
`;
