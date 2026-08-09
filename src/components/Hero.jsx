import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Magnetic from "./Magnetic";

const words = ["Websites", "engineered", "to", "convert."];

export default function Hero() {
  const ref = useRef(null);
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

        {/* animated backdrop — alive on its own, not only on scroll */}
        <motion.div style={{ y: bgY }} className="absolute inset-0 -z-10">
          {/* soft pulsing glow for depth */}
          <motion.div
            animate={{ opacity: [0.5, 0.85, 0.5], scale: [1, 1.08, 1] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[8%] right-[4%] w-[55vw] max-w-[620px] aspect-square rounded-full blur-[90px] bg-signal/10"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(10,10,10,0.06),transparent_45%)]" />
          <svg className="absolute inset-0 w-full h-full opacity-[0.06]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="44" height="44" patternUnits="userSpaceOnUse">
                <path d="M 44 0 L 0 0 0 44" fill="none" stroke="#0A0A0A" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>

          {/* slow-rotating ring composition, top-right */}
          <motion.svg
            animate={{ rotate: 360 }}
            transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
            className="absolute -right-[8%] top-[6%] w-[62vw] max-w-[640px] hidden sm:block text-ink"
            viewBox="0 0 400 400"
            fill="none"
          >
            <circle cx="200" cy="200" r="199" stroke="currentColor" strokeOpacity="0.09" />
            <circle cx="200" cy="200" r="150" stroke="currentColor" strokeOpacity="0.12" strokeDasharray="2 10" />
          </motion.svg>

          <motion.svg
            animate={{ rotate: -360 }}
            transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
            className="absolute -right-[8%] top-[6%] w-[62vw] max-w-[640px] hidden sm:block"
            viewBox="0 0 400 400"
            fill="none"
          >
            <path d="M60 260 C 140 60, 260 60, 340 200" stroke="#FF3B1F" strokeOpacity="0.55" strokeWidth="1.5" />
          </motion.svg>

          {/* small orbiting mark */}
          <motion.div
            animate={{ y: [0, -18, 0], x: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-[14%] top-[34%] w-3 h-3 rounded-full bg-signal hidden sm:block"
          />
          <motion.div
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute right-[30%] top-[58%] font-mono text-[11px] tracking-widest text-graphite/50 hidden md:block"
          >
            SCROLL ↓
          </motion.div>
        </motion.div>

        <div className="max-w-[1400px] mx-auto px-5 md:px-10 w-full">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 font-mono text-[11px] md:text-[12px] uppercase tracking-[0.25em] text-graphite mb-6 md:mb-8"
          >
            <span className="w-8 h-[1px] bg-ink shrink-0" />
            Premium Digital Studio — Est. Tbilisi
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
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-10 mt-8 md:mt-10">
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
