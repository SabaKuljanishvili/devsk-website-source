import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TECH_STACK } from "../lib/caseStudies";
import type { TechItem } from "../lib/caseStudies";

const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

interface TechCardProps {
  tech: TechItem;
}

function TechCard({ tech }: TechCardProps) {
  const [open, setOpen] = useState(false);
  const tipId = useId();

  const show = () => setOpen(true);
  const hide = () => setOpen(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.55, ease: EASE }}
      className="relative h-full"
      onMouseEnter={show}
      onMouseLeave={hide}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        onFocus={show}
        onBlur={hide}
        aria-describedby={tipId}
        data-cursor-hover
        className={`group flex h-full w-full flex-col items-start gap-3 border p-6 text-left transition-all duration-300 md:p-7 ${
          open
            ? "border-signal bg-signal/[0.04] shadow-[0_0_28px_rgba(255,59,31,0.22)]"
            : "border-ink bg-transparent hover:border-signal hover:shadow-[0_0_24px_rgba(255,59,31,0.18)]"
        }`}
      >
        <span className="flex min-h-[2lh] items-start font-display text-2xl leading-tight tracking-tightest text-ink transition-colors duration-300 group-hover:text-signal md:text-3xl">
          {tech.name}
        </span>
        <span className="font-mono text-[11px] uppercase tracking-widest text-graphite">
          {tech.category}
        </span>
        <span
          className={`mt-auto inline-flex items-center gap-1.5 pt-3 font-mono text-[10px] uppercase tracking-widest transition-colors duration-300 ${
            open ? "text-signal" : "text-graphite/70 group-hover:text-signal"
          }`}
        >
          Why DEVSK uses it
          <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5">
            →
          </span>
        </span>
      </button>

      {/* tooltip */}
      <AnimatePresence>
        {open && (
          <motion.div
            id={tipId}
            role="tooltip"
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="pointer-events-none absolute bottom-full left-0 z-20 mb-3 w-64 max-w-[80vw] border border-ink bg-ink p-4 text-paper shadow-[0_16px_40px_rgba(10,10,10,0.25)]"
          >
            <p className="font-mono text-[10px] uppercase tracking-widest text-signal">
              {tech.name}
            </p>
            <p className="mt-2 text-[13px] leading-relaxed text-paper/85">
              {tech.why}
            </p>
            <span className="absolute left-6 top-full h-2 w-2 -translate-y-1 rotate-45 border-b border-r border-ink bg-ink" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function TechStack() {
  return (
    <section
      id="stack"
      className="max-w-[1400px] mx-auto px-5 md:px-10 py-20 md:py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.7 }}
        className="mb-10 md:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <div>
          <div className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.25em] text-graphite mb-4">
            <span className="w-8 h-[1px] bg-ink" /> Tech Stack
          </div>
          <h2 className="font-display font-medium text-4xl md:text-6xl tracking-tightest leading-[0.98] max-w-2xl">
            Tools chosen for a reason.
          </h2>
        </div>
        <p className="max-w-sm text-[15px] leading-relaxed text-graphite md:text-right">
          No hype picks — every tool in our stack earns its place on
          performance, scalability, or both. Hover to see why.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 md:gap-4">
        {TECH_STACK.map((t) => (
          <TechCard key={t.name} tech={t} />
        ))}
      </div>
    </section>
  );
}
