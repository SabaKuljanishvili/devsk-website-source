import { motion } from "framer-motion";
import { Star } from "lucide-react";

const QUOTES = [
  {
    quote:
      "DEVSK rebuilt our site in under two weeks and our conversion rate nearly doubled within the first month.",
    name: "Nino K.",
    role: "Founder, Retail Brand",
    initials: "NK",
  },
  {
    quote:
      "The team communicated clearly at every stage and delivered exactly the premium feel we were after.",
    name: "Levan T.",
    role: "COO, SaaS Company",
    initials: "LT",
  },
  {
    quote:
      "Fast, precise, and genuinely good taste. Our new platform finally looks as serious as the business is.",
    name: "Mariam D.",
    role: "Marketing Lead",
    initials: "MD",
  },
];

function Stars() {
  return (
    <div
      className="flex gap-1 text-signal"
      role="img"
      aria-label="Rated 5 out of 5 stars"
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-current" strokeWidth={0} aria-hidden />
      ))}
    </div>
  );
}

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
          <div className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.25em] text-paper/75 mb-5">
            <span className="w-8 h-[1px] bg-paper/75" /> Client Word
          </div>
          <h2 className="font-display font-medium text-5xl md:text-7xl tracking-tightest leading-[0.95] max-w-2xl">
            Don't take our word for it.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {QUOTES.map((q, i) => (
            <motion.figure
              key={q.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="flex flex-col border-t border-paper/25 pt-7"
            >
              <div className="mb-6 flex items-center justify-between">
                <Stars />
                <span className="font-mono text-[10px] uppercase tracking-widest text-paper/60">
                  Client 0{i + 1}
                </span>
              </div>

              <blockquote className="flex-1">
                <p className="text-xl md:text-[22px] leading-relaxed font-display font-light">
                  “{q.quote}”
                </p>
              </blockquote>

              <figcaption className="mt-8 flex items-center gap-4 border-t border-paper/15 pt-6">
                <span
                  aria-hidden
                  className="flex h-11 w-11 shrink-0 items-center justify-center border border-paper/30 font-mono text-[12px] tracking-widest text-paper"
                >
                  {q.initials}
                </span>
                <div className="min-w-0">
                  <p className="text-[15px] font-semibold text-paper">{q.name}</p>
                  <p className="mt-0.5 font-mono text-[11px] uppercase tracking-widest text-paper/70">
                    {q.role}
                  </p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
