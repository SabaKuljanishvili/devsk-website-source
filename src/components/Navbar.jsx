import { useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";
import { Link } from "react-router-dom";
import Magnetic from "./Magnetic";

const LINKS = [
  { label: "Services", href: "/#services" },
  { label: "Process", href: "/#process" },
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
];

export default function Navbar() {
  const { scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-ink origin-left z-[55]"
        style={{ scaleX: scrollYProgress }}
      />
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "py-3 bg-paper/90 backdrop-blur-md border-b border-line" : "py-6 bg-transparent"
        }`}
      >
        <nav className="max-w-[1400px] mx-auto px-5 md:px-10 flex items-center justify-between">
          <Link to="/#top" data-cursor-hover className="font-display font-extrabold text-xl tracking-tight">
            DEVSK<span className="text-signal">.</span>
          </Link>

          <div className="hidden md:flex items-center gap-10 font-mono text-[13px] uppercase tracking-widest">
            {LINKS.map((l) => (
              <Link key={l.href} to={l.href} data-cursor-hover className="relative group">
                {l.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-ink transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          <Magnetic
            as={Link}
            to="/#contact"
            className="hidden md:inline-flex items-center gap-2 border border-ink px-5 py-2.5 font-mono text-[12px] uppercase tracking-widest hover:bg-ink hover:text-paper transition-colors duration-300"
          >
            Book a Call
          </Magnetic>

          <button
            data-cursor-hover
            className="md:hidden flex flex-col gap-1.5 z-50"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <span className={`w-7 h-[2px] bg-ink transition-transform duration-300 ${open ? "rotate-45 translate-y-[7px]" : ""}`} />
            <span className={`w-7 h-[2px] bg-ink transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
            <span className={`w-7 h-[2px] bg-ink transition-transform duration-300 ${open ? "-rotate-45 -translate-y-[7px]" : ""}`} />
          </button>
        </nav>
      </header>

      <motion.div
        initial={false}
        animate={{ clipPath: open ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 100% 0%)" }}
        transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
        className="fixed inset-0 bg-ink text-paper z-40 flex flex-col justify-center px-8 md:hidden"
      >
        <div className="flex flex-col gap-6 font-display text-4xl">
          {LINKS.map((l) => (
            <Link key={l.href} to={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <Link to="/#contact" onClick={() => setOpen(false)} className="text-signal">
            Book a Call →
          </Link>
        </div>
      </motion.div>
    </>
  );
}
