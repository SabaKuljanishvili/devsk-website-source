import { Link } from "react-router-dom";

const LINKS = [
  { label: "Services", href: "/#services" },
  { label: "Process", href: "/#process" },
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-ink">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-16">
          <Link to="/#top" data-cursor-hover className="font-display font-extrabold text-4xl md:text-6xl tracking-tight">
            DEVSK<span className="text-signal">.</span>
          </Link>
          <Link
            to="/#contact"
            data-cursor-hover
            className="font-mono text-[13px] uppercase tracking-widest border-b border-ink pb-1 w-fit"
          >
            Start a project →
          </Link>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-8 border-t border-line font-mono text-[12px] uppercase tracking-widest text-graphite">
          <p>© 2026 DEVSK Studio. All rights reserved.</p>
          <div className="flex gap-8">
            {LINKS.map((l) => (
              <Link key={l.href} to={l.href} data-cursor-hover className="hover:text-ink">
                {l.label}
              </Link>
            ))}
          </div>
          <p>Tbilisi, Georgia</p>
        </div>
      </div>
    </footer>
  );
}
