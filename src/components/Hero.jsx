import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import Magnetic from "./Magnetic";
import AvailabilityBadge from "./AvailabilityBadge";

const words = ["Websites", "engineered", "to", "convert."];

const RISE = "M30,408 C210,402 330,280 770,120";

const pulse = (dur, begin, path, reduceMotion) =>
  !reduceMotion && (
    <>
      {/* soft halo */}
      <circle r="16" fill="#FF3B1F" opacity="0.15">
        <animateMotion dur={dur} repeatCount="indefinite" begin={begin} path={path} />
      </circle>
      {/* the live pulse — conversion ticking upward */}
      <circle r="5" fill="#FF3B1F">
        <animateMotion dur={dur} repeatCount="indefinite" begin={begin} path={path} />
      </circle>
      <circle r="1.8" fill="#F7F6F2">
        <animateMotion dur={dur} repeatCount="indefinite" begin={begin} path={path} />
      </circle>
    </>
  );

export default function Hero() {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.62]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <section id="top" ref={ref} className="relative h-[108vh]">
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-between pt-28 md:pt-32 pb-8 md:pb-10">

        {/* backdrop — the rise: a conversion line drawing itself, with a pulse
            patrolling it and a faint dashed "before" trend underneath */}
        <motion.div style={{ y: bgY }} className="absolute inset-0 -z-10">
          {/* print-like gradient field */}
          <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_82%_8%,rgba(255,59,31,0.09),transparent_46%),radial-gradient(85%_70%_at_8%_100%,rgba(10,10,10,0.06),transparent_55%)]" />

          {/* blueprint grid — present at the edges, fades out behind the headline */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.07]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="hero-grid" width="44" height="44" patternUnits="userSpaceOnUse">
                <path d="M 44 0 L 0 0 0 44" fill="none" stroke="#0A0A0A" strokeWidth="1" />
              </pattern>
              <radialGradient id="hero-grid-mask" cx="50%" cy="42%" r="72%">
                <stop offset="0%" stopColor="#fff" stopOpacity="0" />
                <stop offset="58%" stopColor="#fff" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#fff" stopOpacity="1" />
              </radialGradient>
              <mask id="hero-grid-fade">
                <rect width="100%" height="100%" fill="url(#hero-grid-mask)" />
              </mask>
            </defs>
            <rect width="100%" height="100%" fill="url(#hero-grid)" mask="url(#hero-grid-fade)" />
          </svg>

          {/* desktop — the rise, drawn live then patrolled by the pulse */}
          <svg
            className="absolute right-[-6%] top-[10%] w-[64vw] max-w-[860px] hidden sm:block"
            viewBox="0 0 800 460"
            fill="none"
            aria-hidden
          >
            <defs>
              <linearGradient id="rise-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FF3B1F" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#FF3B1F" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* faint dashed trend — the "before" line the rise overtakes */}
            <path
              d="M30,400 C210,398 300,372 770,330"
              stroke="#0A0A0A"
              strokeOpacity="0.16"
              strokeWidth="1"
              strokeDasharray="3 8"
            />
            {/* soft area fill beneath the line */}
            <path d="M30,408 C210,402 330,280 770,120 L770,460 L30,460 Z" fill="url(#rise-fill)" />

            {/* the conversion line — drawn on load */}
            <motion.path
              d={RISE}
              stroke="#FF3B1F"
              strokeOpacity="0.75"
              strokeWidth="2"
              pathLength={1}
              initial={{ pathLength: reduceMotion ? 1 : 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.6, ease: "easeInOut" }}
            />

            {/* the pulse — conversion ticking upward, forever */}
            {pulse("6s", "1.8s", RISE, reduceMotion)}
          </svg>

          {/* mobile — the same rise, tucked into the free bottom-right corner */}
          <svg
            className="absolute right-0 bottom-0 w-[52vw] max-w-[300px] sm:hidden"
            viewBox="0 0 320 200"
            fill="none"
            aria-hidden
          >
            <path
              d="M10,180 C90,178 130,120 310,40"
              stroke="#FF3B1F"
              strokeOpacity="0.55"
              strokeWidth="1.5"
            />
            {pulse("8s", "1.8s", "M10,180 C90,178 130,120 310,40", reduceMotion)}
          </svg>

          {/* soft scroll hint */}
          <motion.div
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute right-[7%] top-[78%] font-mono text-[11px] tracking-widest text-graphite/75 hidden md:block"
          >
            SCROLL ↓
          </motion.div>
        </motion.div>

        <div className="max-w-[1400px] mx-auto px-5 md:px-10 w-full">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8 md:mb-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-center gap-3 font-mono text-[11px] md:text-[12px] uppercase tracking-[0.25em] text-graphite">
              <span className="w-8 h-[1px] bg-ink shrink-0" />
              Premium Digital Studio — Est. Tbilisi
            </div>
            <AvailabilityBadge />
          </motion.div>
        </div>

        <motion.div style={{ scale, y, opacity }} className="max-w-[1400px] mx-auto px-5 md:px-10 w-full origin-left">
          <h1 className="font-hero font-medium leading-[1.05] md:leading-[0.95] tracking-tight text-5xl sm:text-6xl md:text-[6.4vw] flex flex-wrap gap-x-[0.24em]">
            {words.map((word, i) => (
              <span key={word + i} className="overflow-hidden inline-block">
                <motion.span
                  className={`inline-block ${i === 1 ? "italic text-signal" : ""}`}
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.85, delay: 0.15 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>
        </motion.div>

        <div className="max-w-[1400px] mx-auto px-5 md:px-10 w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 md:gap-12 mt-10 md:mt-14">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="max-w-sm text-graphite text-base md:text-lg leading-relaxed"
            >
              Fast, modern websites that turn visitors into customers.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.72 }}
              className="flex items-center gap-6"
            >
              <Magnetic
                as="a"
                href="#contact"
                className="inline-flex items-center gap-3 bg-ink text-paper px-6 md:px-7 py-3.5 md:py-4 font-mono text-[12px] uppercase tracking-widest"
              >
                Start a Project <span aria-hidden>→</span>
              </Magnetic>
              <a href="#work" data-cursor-hover className="hidden sm:inline font-mono text-[12px] uppercase tracking-widest border-b border-ink pb-1">
                See the Work ↓
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
