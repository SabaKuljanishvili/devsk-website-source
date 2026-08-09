import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const PROJECTS = [
  {
    tag: "E-Commerce",
    title: "Online Store",
    img: "https://i.postimg.cc/XJDj2FfJ/p5Mkx.webp",
  },
  {
    tag: "Corporate Platform",
    title: "Corporate Website",
    img: "https://i.postimg.cc/8zV1nT6d/Mq-HXI.webp",
  },
  {
    tag: "Web App / SaaS",
    title: "Business Management System",
    img: "https://i.postimg.cc/wvkXWVJf/Gemini-Generated-Image-ux7degux7degux7d.webp",
  },
  {
    tag: "Landing Page",
    title: "Promo Page",
    img: "https://i.postimg.cc/26xQHwvt/Chat-GPT-Image-Apr-29-2026-01-21-06-AM.webp",
  },
];

function ProjectCard({ p }) {
  return (
    <motion.a
      href="#contact"
      data-cursor-hover
      className="group relative block overflow-hidden bg-line aspect-[4/3]"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
    >
      <motion.img
        src={p.img}
        alt={p.title}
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
          <p className="font-mono text-[10px] uppercase tracking-widest mb-1">{p.tag}</p>
          <h3 className="font-display text-lg md:text-xl">{p.title}</h3>
        </div>
        <span className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-paper flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-500 shrink-0">
          <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5" strokeWidth={1.6} />
        </span>
      </div>
    </motion.a>
  );
}

export default function Work() {
  return (
    <section id="work" className="max-w-[1400px] mx-auto px-5 md:px-10 py-20 md:py-32">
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
      </motion.div>

      <div className="grid grid-cols-2 gap-3 md:gap-6">
        {PROJECTS.map((p) => (
          <ProjectCard p={p} key={p.title} />
        ))}
      </div>
    </section>
  );
}
