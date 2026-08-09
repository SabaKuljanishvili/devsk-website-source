import { useState } from "react";
import { motion } from "framer-motion";
import { PhoneCall, Check } from "lucide-react";
import Magnetic from "./Magnetic";

const AGENDA = [
  "Discuss your project's needs",
  "Choose the right tech stack",
  "Estimate timeline and budget",
  "Answer every question you have",
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="max-w-[1400px] mx-auto px-5 md:px-10 py-20 md:py-28">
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
            <p className="font-mono text-[11px] uppercase tracking-widest text-smoke mt-5 text-center">
              Free · no commitment · reply within 24h
            </p>
          </div>
        </motion.div>

        <motion.div
          id="contact-form"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          {sent ? (
            <div className="h-full flex flex-col items-center justify-center text-center border border-line p-10 min-h-[400px]">
              <Check className="w-10 h-10 mb-4" strokeWidth={1.4} />
              <h3 className="font-display text-2xl mb-2">Message sent</h3>
              <p className="text-graphite">We'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={submit} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="font-mono text-[11px] uppercase tracking-widest text-smoke">Name *</label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-transparent border-b border-ink py-3 focus:outline-none focus:border-signal transition-colors"
                  />
                </div>
                <div>
                  <label className="font-mono text-[11px] uppercase tracking-widest text-smoke">Email *</label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-transparent border-b border-ink py-3 focus:outline-none focus:border-signal transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="font-mono text-[11px] uppercase tracking-widest text-smoke">Company</label>
                <input
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="w-full bg-transparent border-b border-ink py-3 focus:outline-none focus:border-signal transition-colors"
                />
              </div>
              <div>
                <label className="font-mono text-[11px] uppercase tracking-widest text-smoke">Tell us about your goals *</label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-transparent border-b border-ink py-3 focus:outline-none focus:border-signal transition-colors resize-none"
                />
              </div>
              <Magnetic
                as="button"
                type="submit"
                className="mt-4 inline-flex items-center justify-center gap-3 bg-ink text-paper px-7 py-4 font-mono text-[12px] uppercase tracking-widest"
              >
                Send Message →
              </Magnetic>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
