import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";

function Counter({ to, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

const STATS = [
  { to: 20, suffix: "+", label: "Projects completed" },
  { to: 98, suffix: "%", label: "Client satisfaction" },
  { to: 12, suffix: "", label: "Avg. days to launch" },
  { to: 3, suffix: "+", label: "Years of experience" },
];

export default function Stats() {
  return (
    <section className="max-w-[1400px] mx-auto px-6 md:px-10 py-20 md:py-28 border-b border-line">
      <div className="grid grid-cols-2 gap-10 md:grid-cols-4 md:gap-6">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
          >
            <div className="mb-2 text-5xl font-display md:text-6xl tracking-tightest">
              <Counter to={s.to} suffix={s.suffix} />
            </div>
            <p className="font-mono text-[12px] uppercase tracking-widest text-graphite">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
