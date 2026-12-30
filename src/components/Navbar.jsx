import { useEffect, useRef, useState } from "react";
import { motion, useScroll } from "framer-motion";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Magnetic from "./Magnetic";

const LINKS = [
  { label: "Services", href: "/#services" },
  { label: "Process", href: "/#process" },
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
];

// Must match the menu clip-path transition below.
const MENU_MS = 320;

function prefersReduced() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function scrollToHash(href) {
  const id = href.split("#")[1];
  if (!id) return;
  const el = document.getElementById(id);
  if (!el) return;
  const header = document.querySelector("header");
  const offset = (header ? header.offsetHeight : 64) + 12;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top: Math.max(0, top), behavior: prefersReduced() ? "auto" : "smooth" });
}

export default function Navbar() {
  const { scrollYProgress } = useScroll();
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const rafRef = useRef(0);
  const closeTimer = useRef(0);

  // Passive, rAF-throttled scroll listener.
  useEffect(() => {
    const onScroll = () => {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = 0;
        setScrolled(window.scrollY > 40);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Lock page scroll while the mobile menu is open; always release on close/unmount.
  useEffect(() => {
    if (open) document.body.classList.add("menu-open");
    else document.body.classList.remove("menu-open");
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const closeMenu = () => {
    setOpen(false);
    document.body.classList.remove("menu-open");
  };

  // Desktop / logo links on the home page: smooth jump to the section.
  // Mobile menu links: close first, wait for the transition, then scroll.
  const onLinkClick = (href, inMenu) => (e) => {
    const onHome = location.pathname === "/";
    if (!inMenu) {
      if (!onHome) return;
      e.preventDefault();
      if (window.location.hash !== `#${href.split("#")[1]}`) {
        window.history.pushState(null, "", href);
      }
      scrollToHash(href);
      return;
    }

    e.preventDefault();
    closeMenu();
    // Release scroll lock before we scroll.
    document.body.classList.remove("menu-open");

    const run = () => {
      if (onHome) {
        if (window.location.hash !== `#${href.split("#")[1]}`) {
          window.history.pushState(null, "", href);
        }
        scrollToHash(href);
      } else {
        // Cross-page link: let the router open the home page at that hash.
        navigate(href);
      }
    };

    const wait = prefersReduced() ? 0 : MENU_MS;
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(run, wait);
  };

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
          <Link
            to="/#top"
            onClick={onLinkClick("/#top", false)}
            data-cursor-hover
            className="font-brand font-extrabold text-xl tracking-tight"
          >
            DEVSK<span className="text-signal">.</span>
          </Link>

          <div className="hidden md:flex items-center gap-10 font-mono text-[13px] uppercase tracking-widest">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                to={l.href}
                onClick={onLinkClick(l.href, false)}
                data-cursor-hover
                className="relative group"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-ink transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          <Magnetic
            as={Link}
            to="/#contact"
            onClick={onLinkClick("/#contact", false)}
            className="hidden md:inline-flex items-center gap-2 border border-ink px-5 py-2.5 font-mono text-[12px] uppercase tracking-widest hover:bg-ink hover:text-paper transition-colors duration-300"
          >
            Book a Call
          </Magnetic>

          <button
            type="button"
            data-cursor-hover
            className="md:hidden flex flex-col gap-1.5 z-50"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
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
        transition={{ duration: MENU_MS / 1000, ease: [0.76, 0, 0.24, 1] }}
        className="fixed inset-0 bg-ink text-paper z-40 flex flex-col justify-center px-8 md:hidden"
        style={{ pointerEvents: open ? "auto" : "none" }}
        aria-hidden={!open}
      >
        <div className="flex flex-col gap-6 font-display text-4xl">
          {LINKS.map((l) => (
            <Link key={l.href} to={l.href} onClick={onLinkClick(l.href, true)}>
              {l.label}
            </Link>
          ))}
          <Link to="/#contact" onClick={onLinkClick("/#contact", true)} className="text-signal">
            Book a Call →
          </Link>
        </div>
      </motion.div>
    </>
  );
}
