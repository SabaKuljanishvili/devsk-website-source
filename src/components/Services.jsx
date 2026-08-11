import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "../data/services";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

export default function Services() {
  return (
    <section id="services" className="max-w-[1400px] mx-auto px-5 md:px-10 py-20 md:py-28">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.25em] text-graphite mb-5">
            <span className="w-8 h-[1px] bg-ink" /> What We Do
          </div>
          <h2 className="font-display font-medium text-5xl md:text-7xl tracking-tightest leading-[0.95]">
            From idea to a<br /> finished product.
          </h2>
        </motion.div>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="border-t border-ink"
      >
        {SERVICES.map((s) => (
          <motion.div key={s.n} variants={item}>
            <Link
              to={`/services/${s.slug}`}
              data-cursor-hover
              className="group grid grid-cols-1 md:grid-cols-[80px_1fr_1fr_60px] items-center gap-6 md:gap-10 border-b border-line py-9 hover:bg-ink hover:text-paper transition-colors duration-500 px-2 md:px-4 -mx-2 md:-mx-4"
            >
              <span className="font-mono text-sm text-graphite group-hover:text-paper/70">{s.n}</span>
              <div className="flex items-center gap-4">
                <s.icon className="w-6 h-6 shrink-0" strokeWidth={1.4} />
                <h3 className="font-display text-2xl md:text-3xl tracking-tight">{s.title}</h3>
              </div>
              <p className="text-graphite group-hover:text-paper/70 leading-relaxed max-w-md">{s.text}</p>
              <ArrowUpRight className="w-6 h-6 justify-self-end opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-500" strokeWidth={1.4} />
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
