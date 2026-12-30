import { motion } from "framer-motion";

const STEPS = [
  {
    n: "01",
    title: "Discover",
    text: "A free call to understand your goals, audience, and the problem to solve.",
  },
  {
    n: "02",
    title: "Design",
    text: "Wireframes and a full visual direction, reviewed together before we build.",
  },
  {
    n: "03",
    title: "Build",
    text: "Development sprints with staged previews, so you watch it come together.",
  },
  {
    n: "04",
    title: "Launch & Grow",
    text: "We ship, then stay on for SEO, support, and iteration as users arrive.",
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="relative bg-ink text-paper py-20 md:py-28 overflow-hidden"
      data-rail
      data-rail-label="Process"
      data-rail-theme="dark"
    >
      <div className="relative z-10 max-w-[1400px] mx-auto px-5 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7 }}
          className="mb-10 md:mb-16"
        >
          <div className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.25em] text-paper/75 mb-5">
            <span className="w-8 h-[1px] bg-paper/75" /> How We Work
          </div>
          <h2 className="font-display font-medium text-5xl md:text-7xl tracking-tightest leading-[0.95] max-w-3xl">
            A process built for momentum, not meetings.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-px bg-paper/15">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, scale: 0.92, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="bg-ink p-7 md:p-8 min-h-[280px] flex flex-col justify-between"
            >
              <span className="font-mono text-signal text-sm">{s.n}</span>
              <div>
                <h3 className="font-display text-2xl md:text-[28px] mb-3">{s.title}</h3>
                <p className="text-paper/80 leading-relaxed text-[15px]">{s.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
