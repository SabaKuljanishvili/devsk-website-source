import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import Magnetic from "../components/Magnetic";
import { SERVICES, getService } from "../data/services";

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getService(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!service) return <Navigate to="/" replace />;

  const others = SERVICES.filter((s) => s.slug !== slug);

  return (
    <main className="pt-28 md:pt-36">
      <section className="max-w-[1400px] mx-auto px-5 md:px-10 pb-16 md:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Link
            to="/#services"
            data-cursor-hover
            className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-widest text-graphite hover:text-ink mb-8 md:mb-10"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.6} />
            All Services
          </Link>

          <div className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.25em] text-graphite mb-5">
            <span className="w-8 h-[1px] bg-ink" /> Service {service.n}
          </div>

          <h1 className="font-display font-medium text-4xl sm:text-5xl md:text-7xl tracking-tightest leading-[0.98] mb-6 flex items-center gap-4">
            <service.icon className="w-9 h-9 md:w-12 md:h-12 shrink-0" strokeWidth={1.3} />
            {service.title}
          </h1>

          <p className="max-w-2xl text-graphite text-lg md:text-xl leading-relaxed">
            {service.description}
          </p>
        </motion.div>
      </section>

      <section className="max-w-[1400px] mx-auto px-5 md:px-10 py-16 md:py-24 border-t border-line">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.25em] text-graphite mb-5">
              <span className="w-8 h-[1px] bg-ink" /> What's Included
            </div>
            <ul className="flex flex-col gap-4">
              {service.included.map((inc) => (
                <li key={inc} className="flex items-start gap-3 text-lg text-graphite">
                  <Check className="w-5 h-5 mt-1 shrink-0 text-ink" strokeWidth={1.8} />
                  {inc}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="border border-ink p-8 md:p-10"
          >
            <p className="font-display text-2xl md:text-3xl leading-snug mb-6">
              Ready to talk about {service.title.toLowerCase()}?
            </p>
            <Magnetic
              as={Link}
              to="/#contact"
              className="inline-flex items-center gap-3 bg-ink text-paper px-7 py-4 font-mono text-[12px] uppercase tracking-widest w-full justify-center"
            >
              Start a Project →
            </Magnetic>
            <p className="font-mono text-[11px] uppercase tracking-widest text-smoke mt-5 text-center">
              Free consultation · reply within 24h
            </p>
          </motion.div>
        </div>
      </section>

      <section className="max-w-[1400px] mx-auto px-5 md:px-10 py-16 md:py-24 border-t border-line">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="mb-10 md:mb-14"
        >
          <div className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.25em] text-graphite mb-5">
            <span className="w-8 h-[1px] bg-ink" /> Examples
          </div>
          <h2 className="font-display font-medium text-3xl md:text-5xl tracking-tightest">
            Recent work in this area.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
          {service.examples.map((ex, i) => (
            <motion.div
              key={ex.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="border-t border-line pt-6"
            >
              {ex.tag && (
                <span className="mb-3 inline-flex w-fit items-center border border-ink px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-graphite">
                  [{ex.tag}]
                </span>
              )}
              <h3 className="font-display text-xl mb-2">{ex.title}</h3>
              <p className="text-graphite leading-relaxed">{ex.blurb}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="max-w-[1400px] mx-auto px-5 md:px-10 py-16 md:py-24 border-t border-line">
        <div className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.25em] text-graphite mb-8">
          <span className="w-8 h-[1px] bg-ink" /> Other Services
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-line">
          {others.map((s) => (
            <Link
              key={s.slug}
              to={`/services/${s.slug}`}
              data-cursor-hover
              className="group bg-paper p-7 flex flex-col justify-between min-h-[160px] hover:bg-ink hover:text-paper transition-colors duration-500"
            >
              <s.icon className="w-6 h-6" strokeWidth={1.4} />
              <div className="flex items-end justify-between gap-3 mt-6">
                <h3 className="font-display text-lg leading-tight">{s.title}</h3>
                <ArrowUpRight className="w-5 h-5 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" strokeWidth={1.6} />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
