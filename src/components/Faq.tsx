import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";

const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

const FAQ_ITEMS = [
  {
    q: "How long does a typical project take?",
    a: "A landing page ships in 1–2 weeks, an e-commerce store in 4–8 weeks, and a full platform in 8–16 weeks depending on scope. You get a staged timeline with previews at every milestone — no black box.",
  },
  {
    q: "How do you price projects?",
    a: "Two models: fixed-scope quotes for well-defined builds and monthly retainers for ongoing work. You always know the number before we start — and the estimator above gives you a directional range in under a minute.",
  },
  {
    q: "Do you offer support after launch?",
    a: "Yes — every launch includes 30 days of free support. After that, most clients move to a care retainer covering monitoring, security updates, SEO, and ongoing iteration as users arrive.",
  },
  {
    q: "Who owns the code and design?",
    a: "You do. Everything we build — code, design files, copy, and infrastructure — is delivered and yours from day one, with no lock-in and no hostage-taking.",
  },
  {
    q: "How many revisions are included?",
    a: "Design work includes two structured revision rounds per phase. Anything beyond that is quoted transparently in advance — scope changes are always agreed before any work happens.",
  },
  {
    q: "How do we communicate during the build?",
    a: "A dedicated Slack or WhatsApp channel, weekly progress notes, and staged preview links. You watch it come together and can redirect at any milestone.",
  },
];

interface FaqItemProps {
  q: string;
  a: string;
  open: boolean;
  onToggle: () => void;
  index: number;
}

function FaqItem({ q, a, open, onToggle, index }: FaqItemProps) {
  const btnId = useId();
  const panelId = useId();

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, ease: EASE, delay: index * 0.05 }}
      className="border-b border-ink"
    >
      <h3>
        <button
          type="button"
          id={btnId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          data-cursor-hover
          className="group flex w-full items-center justify-between gap-6 py-6 text-left"
        >
          <span className="font-display text-lg tracking-tight text-ink transition-colors duration-300 group-hover:text-signal md:text-xl">
            {q}
          </span>
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center border transition-colors duration-300 ${
              open
                ? "border-signal bg-signal text-white"
                : "border-ink text-ink group-hover:border-signal group-hover:text-signal"
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? "minus" : "plus"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex"
              >
                {open ? (
                  <Minus className="h-4 w-4" strokeWidth={1.8} />
                ) : (
                  <Plus className="h-4 w-4" strokeWidth={1.8} />
                )}
              </motion.span>
            </AnimatePresence>
          </span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={btnId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pb-7 text-[15px] leading-relaxed text-graphite">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="max-w-[1400px] mx-auto px-5 md:px-10 py-20 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.7 }}
        className="mb-10 md:mb-16 grid grid-cols-1 gap-6 md:grid-cols-2 md:items-end"
      >
        <div>
          <div className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.25em] text-graphite mb-4">
            <span className="w-8 h-[1px] bg-ink" /> FAQ
          </div>
          <h2 className="font-display font-medium text-4xl md:text-6xl tracking-tightest leading-[0.98]">
            Answers before you ask.
          </h2>
        </div>
        <p className="max-w-sm text-[15px] leading-relaxed text-graphite md:justify-self-end md:text-right">
          The questions every client asks — answered straight. Anything else,
          we're one message away.
        </p>
      </motion.div>

      <div className="border-t border-ink">
        {FAQ_ITEMS.map((item, i) => (
          <FaqItem
            key={item.q}
            q={item.q}
            a={item.a}
            index={i}
            open={openIndex === i}
            onToggle={() => setOpenIndex(openIndex === i ? null : i)}
          />
        ))}
      </div>
    </section>
  );
}
