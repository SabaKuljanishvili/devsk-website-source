import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import CaseStudyModal from "./CaseStudyModal";
import { CASE_STUDIES } from "../lib/caseStudies";
import { fetchCaseStudies } from "../lib/api";

function ProjectCard({ study, onOpen, featured = false }) {
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      data-cursor-hover
      aria-label={`Open case study — ${study.client}`}
      className={`group relative block w-full cursor-pointer overflow-hidden bg-line text-left ${
        featured ? "col-span-2 aspect-[16/9] md:aspect-[21/9]" : "aspect-[4/3]"
      }`}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
    >
      <motion.img
        src={study.image}
        alt={study.client}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover"
        initial={{ scale: 1.18 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      />
      <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/45 transition-colors duration-500" />
      <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 flex items-end justify-between translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
        <div className="text-paper opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <p className="font-mono text-[10px] uppercase tracking-widest mb-1">
            {study.category}
          </p>
          <h3 className="font-display text-lg md:text-xl">{study.client}</h3>
        </div>
        <span className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-paper flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-500 shrink-0">
          <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5" strokeWidth={1.6} />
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
        // Featured first (big card), then manual sortOrder, then stable.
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
      className="max-w-[1400px] mx-auto px-5 md:px-10 py-20 md:py-32"
      data-rail
      data-rail-label="Work"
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

      <div className="grid grid-cols-2 gap-3 md:gap-6">
        {studies.map((study) => (
          <ProjectCard
            key={study.id}
            study={study}
            onOpen={() => setActive(study)}
            featured={Boolean(study.featured)}
          />
        ))}
      </div>

      <CaseStudyModal study={active} onClose={() => setActive(null)} />
    </section>
  );
}
