import { motion } from "framer-motion";
import { Gem, Gauge, ShieldCheck } from "lucide-react";

const PILLARS = [
  { icon: Gem, title: "Pixel-perfect craft", text: "Minimal, on-trend UI, built with obsessive attention to detail." },
  { icon: Gauge, title: "Optimised architecture", text: "Fast, secure, and scalable code from the first commit." },
  { icon: ShieldCheck, title: "Full support", text: "Ongoing monitoring and security once the site is live." },
];

export default function About() {
  return (
    <section id="about" className="max-w-[1400px] mx-auto px-5 md:px-10 py-20 md:py-28">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.25em] text-graphite mb-5">
            <span className="w-8 h-[1px] bg-ink" /> DEVSK Studio
          </div>
          <h2 className="font-display font-medium text-5xl md:text-6xl tracking-tightest leading-[0.98] mb-8">
            We build the future, one interface at a time.
          </h2>
          <p className="text-graphite text-lg leading-relaxed max-w-lg">
            DEVSK is a digital studio blending premium aesthetics with modern
            web technology. We partner with ambitious teams and help them grow
            through design and engineering that actually performs.
          </p>
        </motion.div>

        <div className="flex flex-col gap-px bg-line">
          {PILLARS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-paper p-8 flex items-start gap-6"
            >
              <p.icon className="w-7 h-7 shrink-0 mt-1" strokeWidth={1.3} />
              <div>
                <h3 className="font-display text-xl mb-2">{p.title}</h3>
                <p className="text-graphite leading-relaxed">{p.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
