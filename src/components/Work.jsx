import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import CaseStudyModal from "./CaseStudyModal";
import { CASE_STUDIES } from "../lib/caseStudies";
import { fetchCaseStudies } from "../lib/api";

function ProjectCard({ study, onOpen }) {
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      data-cursor-hover
      aria-label={`Open case study — ${study.client}`}
      className="group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden bg-line text-left"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
    >
      <motion.img
        src={study.image}
        alt={study.client}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
        initial={{ scale: 1.12 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent transition-colors duration-500 group-hover:from-ink/95" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 md:p-5">
        <div className="min-w-0 text-paper">
          <p className="mb-1 truncate font-mono text-[10px] uppercase tracking-widest text-paper/70">
            {study.category}
          </p>
          <h3 className="truncate font-display text-lg md:text-xl">{study.client}</h3>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] uppercase tracking-widest text-paper">
          Case study
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            strokeWidth={1.6}
          />
        </span>
      </div>
    </motion.button>
  );
}

export default function Work() {
  const [studies, setStudies] = useState(CASE_STUDIES);
  const [active, setActive] = useState(null);

  // Load from the Strapi CMS when it's available; keep the bundled data otherwise.
  useEffect(() => {
    let cancelled = false;
    fetchCaseStudies().then((list) => {
      if (!cancelled && list.length > 0) {
        // Featured first, then manual sortOrder, then stable.
        const sorted = [...list].sort((a, b) => {
          if (Boolean(a.featured) !== Boolean(b.featured)) return a.featured ? -1 : 1;
          return (a.sortOrder ?? 0) - (b.sortOrder ?? 0);
        });
        setStudies(sorted);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section
      id="work"
      className="max-w-[1400px] mx-auto px-5 md:px-10 py-20 md:py-28"
      data-rail
      data-rail-label="Work"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.7 }}
        className="mb-8 md:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <div>
          <div className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.25em] text-graphite mb-4">
            <span className="w-8 h-[1px] bg-ink" /> Selected Work
          </div>
          <h2 className="font-display font-medium text-4xl md:text-6xl tracking-tightest leading-[0.98]">
            Projects we're proud to ship.
          </h2>
        </div>
        <p className="max-w-sm text-[15px] leading-relaxed text-graphite md:text-right">
          Click any project for the full story — problem, solution, and the
          numbers that moved.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {studies.map((study) => (
          <ProjectCard key={study.id} study={study} onOpen={() => setActive(study)} />
        ))}
      </div>

      <CaseStudyModal study={active} onClose={() => setActive(null)} />
    </section>
  );
}
