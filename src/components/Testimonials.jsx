import { motion } from "framer-motion";

const QUOTES = [
  {
    quote: "DEVSK rebuilt our site in under two weeks and our conversion rate nearly doubled within the first month.",
    name: "Nino K.",
    role: "Founder, Retail Brand",
  },
  {
    quote: "The team communicated clearly at every stage and delivered exactly the premium feel we were after.",
    name: "Levan T.",
    role: "COO, SaaS Company",
  },
  {
    quote: "Fast, precise, and genuinely good taste. Our new platform finally looks as serious as the business is.",
    name: "Mariam D.",
    role: "Marketing Lead",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-ink text-paper py-20 md:py-28">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7 }}
          className="mb-10 md:mb-16"
        >
          <div className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.25em] text-paper/50 mb-5">
            <span className="w-8 h-[1px] bg-paper/50" /> Client Word
          </div>
          <h2 className="font-display font-medium text-5xl md:text-7xl tracking-tightest leading-[0.95] max-w-2xl">
            Don't take our word for it.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {QUOTES.map((q, i) => (
            <motion.div
              key={q.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="border-t border-paper/20 pt-8"
            >
              <p className="text-xl md:text-[22px] leading-relaxed font-display font-light mb-8">
                “{q.quote}”
              </p>
              <p className="font-mono text-[12px] uppercase tracking-widest text-paper/60">
                {q.name} — {q.role}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
