import { motion } from "framer-motion";
import { PhoneCall, Check } from "lucide-react";
import Magnetic from "./Magnetic";
import ProjectEstimator from "./ProjectEstimator";

const AGENDA = [
  "Discuss your project's needs",
  "Choose the right tech stack",
  "Estimate timeline and budget",
  "Answer every question you have",
];

export default function Contact() {

  return (
    <section
      id="contact"
      className="max-w-[1400px] mx-auto px-5 md:px-10 py-20 md:py-28"
      data-rail
      data-rail-label="Contact"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.7 }}
        className="mb-16 md:mb-20"
      >
        <div className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.25em] text-graphite mb-5">
          <span className="w-8 h-[1px] bg-ink" /> Free Consultation
        </div>
        <h2 className="font-display font-medium text-5xl md:text-7xl tracking-tightest leading-[0.95] max-w-3xl">
          Let's plan your project.
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
        >
          <div className="border border-ink p-8 md:p-10">
            <PhoneCall className="w-8 h-8 mb-6" strokeWidth={1.3} />
            <h3 className="font-display text-2xl md:text-3xl mb-6">
              30-minute video call
            </h3>
            <ul className="flex flex-col gap-3 mb-10">
              {AGENDA.map((a) => (
                <li key={a} className="flex items-start gap-3 text-graphite">
                  <Check className="w-4 h-4 mt-1 shrink-0" strokeWidth={2} />
                  {a}
                </li>
              ))}
            </ul>
            <Magnetic
              as="a"
              href="#contact-form"
              className="inline-flex items-center gap-3 bg-ink text-paper px-7 py-4 font-mono text-[12px] uppercase tracking-widest w-full justify-center"
            >
              Schedule a Time →
            </Magnetic>
            <p className="font-mono text-[11px] uppercase tracking-widest text-graphite mt-5 text-center">
              Free · no commitment · reply within 24h
            </p>
            <a
              href="tel:+995592128283"
              data-cursor-hover
              className="mt-4 mx-auto flex w-fit items-center gap-2 border-b border-ink pb-0.5 font-mono text-[12px] uppercase tracking-widest text-ink transition-colors duration-300 hover:text-signal"
            >
              or call +995 592 12 82 83
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <ProjectEstimator />
        </motion.div>
      </div>
    </section>
  );
}
