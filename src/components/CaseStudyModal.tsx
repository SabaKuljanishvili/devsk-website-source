import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import type { CaseStudy } from "../lib/caseStudies";
import BeforeAfterSlider from "./BeforeAfterSlider";

const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

/* ------------------------------------------------------------------ */
/* Case study modal / drawer                                           */
/* ------------------------------------------------------------------ */

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
}

export default function CaseStudyModal({ study, onClose }: CaseStudyModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!study) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.classList.add("menu-open");
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      document.body.classList.remove("menu-open");
    };
  }, [study, onClose]);

  return (
    <AnimatePresence>
      {study && (
        <motion.div
          key="case-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-end justify-center bg-ink/60 sm:items-center sm:p-6"
          role="presentation"
        >
          <motion.div
            key="case-dialog"
            ref={dialogRef}
            initial={{ opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 48 }}
            transition={{ duration: 0.35, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`Case study — ${study.client}`}
            tabIndex={-1}
            className="flex max-h-[92vh] w-full flex-col border border-ink bg-paper outline-none focus:outline-none sm:max-h-[85vh] sm:max-w-4xl"
          >
            {/* header */}
            <div className="flex items-center justify-between border-b border-ink px-6 py-4">
              <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-graphite">
                <span className="w-8 h-[1px] bg-ink" />
                Case Study
              </p>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                data-cursor-hover
                className="p-2 text-graphite transition-colors hover:text-signal"
              >
                <X className="h-5 w-5" strokeWidth={1.6} />
              </button>
            </div>

            {/* scrollable body */}
            <div className="overflow-y-auto">
              <div className="px-6 py-8 md:px-10 md:py-10">
                {/* intro */}
                <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                  <div>
                    <p className="font-mono text-[12px] uppercase tracking-[0.25em] text-signal">
                      {study.category}
                    </p>
                    <h3 className="mt-3 font-display text-3xl tracking-tightest text-ink md:text-5xl">
                      {study.client}
                    </h3>
                    <p className="mt-4 font-mono text-[12px] uppercase tracking-widest text-graphite">
                      {study.year} · {study.tagline}
                    </p>
                  </div>
                  <a
                    href={study.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor-hover
                    className="inline-flex shrink-0 items-center justify-center gap-2.5 bg-ink px-7 py-4 font-mono text-[12px] uppercase tracking-widest text-paper transition-colors duration-300 hover:bg-signal hover:text-white"
                  >
                    Live Demo
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                  </a>
                </div>

                {/* hero image */}
                <div className="mt-8 border border-ink bg-line">
                  <img
                    src={study.image}
                    alt={`${study.client} — project preview`}
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>

                {/* problem / solution */}
                <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
                  <div className="border-t border-ink pt-5">
                    <p className="font-mono text-[11px] uppercase tracking-widest text-graphite">
                      The Problem
                    </p>
                    <p className="mt-3 text-[15px] leading-relaxed text-graphite">
                      {study.problem}
                    </p>
                  </div>
                  <div className="border-t border-ink pt-5">
                    <p className="font-mono text-[11px] uppercase tracking-widest text-graphite">
                      The Solution
                    </p>
                    <p className="mt-3 text-[15px] leading-relaxed text-graphite">
                      {study.solution}
                    </p>
                  </div>
                </div>

                {/* metrics */}
                <div className="mt-12">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-graphite">
                    Key Metrics
                  </p>
                  <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
                    {study.metrics.map((m, i) => (
                      <motion.div
                        key={m.label}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, ease: EASE, delay: 0.1 + i * 0.06 }}
                        className="border-t border-ink pt-4"
                      >
                        <p className="font-display text-3xl tracking-tightest text-ink md:text-4xl">
                          {m.value}
                        </p>
                        <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-graphite">
                          {m.label}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* tech stack — grouped into frontend vs backend/database tiers */}
                <div className="mt-12">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-graphite">
                    Tech Stack Used
                  </p>
                  {(
                    [
                      { key: "frontend", label: "Frontend" },
                      { key: "backend", label: "Backend / Database" },
                    ] as const
                  ).map((group) => {
                    const items = study.stack.filter((t) => t.tier === group.key);
                    if (items.length === 0) return null;
                    return (
                      <div key={group.key} className="mt-4">
                        <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-graphite">
                          {group.label}
                        </p>
                        <div className="flex flex-wrap gap-2.5">
                          {items.map((t) => (
                            <span
                              key={t.name}
                              className="border border-ink px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest text-graphite"
                            >
                              {t.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* gallery */}
                <div className="mt-12">
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="font-mono text-[11px] uppercase tracking-widest text-graphite">
                      Before / After
                    </p>
                    <p className="hidden font-mono text-[10px] uppercase tracking-widest text-graphite sm:block">
                      Drag the handle
                    </p>
                  </div>
                  <div className="mt-4">
                    <BeforeAfterSlider
                      image={study.image}
                      beforeImage={study.beforeImage}
                      alt={study.client}
                      leftLabel="Before"
                      rightLabel="After"
                      labelVariant="corners"
                    />
                  </div>
                </div>

                {/* footer CTA */}
                <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-ink pt-8 sm:flex-row sm:items-center">
                  <div>
                    <h4 className="font-display text-xl tracking-tightest text-ink">
                      Want results like these?
                    </h4>
                    <p className="mt-1 text-[14px] text-graphite">
                      Get a directional estimate in under a minute — no commitment.
                    </p>
                  </div>
                  <a
                    href="#contact"
                    onClick={onClose}
                    data-cursor-hover
                    className="inline-flex shrink-0 items-center justify-center gap-2.5 bg-ink px-7 py-4 font-mono text-[12px] uppercase tracking-widest text-paper transition-colors duration-300 hover:bg-signal hover:text-white"
                  >
                    Start a similar project
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
