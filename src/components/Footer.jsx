import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CopyEmailButton from "./CopyEmailButton";

const LINKS = [
  { label: "Services", href: "/#services" },
  { label: "Process", href: "/#process" },
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

const SOCIALS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  {
    label: "GitHub",
    href: "https://github.com/",
    path: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  },
  {
    label: "X (Twitter)",
    href: "https://x.com/",
    path: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
  },
];

/** Live Tbilisi time — Georgia is on UTC+4 all year, no DST. */
function TbilisiClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Tbilisi",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(now);

  return (
    <span
      className="inline-flex items-center gap-2.5 border border-ink px-3.5 py-2 text-graphite"
      title={new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Tbilisi",
        dateStyle: "full",
        timeStyle: "long",
      }).format(now)}
    >
      <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden>
        <span className="live-ping absolute inline-flex h-full w-full rounded-full bg-live" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-live" />
      </span>
      <span aria-hidden>Tbilisi, Georgia — UTC+4</span>
      <span className="tabular-nums text-ink">{time}</span>
    </span>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-ink">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-[auto_1fr_auto] items-start md:items-end gap-10 mb-16">
          <Link
            to="/#top"
            data-cursor-hover
            className="font-display font-extrabold text-4xl md:text-6xl tracking-tight"
          >
            DEVSK<span className="text-signal">.</span>
          </Link>

          <p className="hidden md:block max-w-sm text-graphite text-[15px] leading-relaxed">
            Premium digital studio in Tbilisi — fast, modern websites engineered
            to convert visitors into customers.
          </p>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <Link
              to="/#contact"
              data-cursor-hover
              className="font-mono text-[13px] uppercase tracking-widest border-b border-ink pb-1 w-fit"
            >
              Start a project →
            </Link>
            <CopyEmailButton />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pt-8 border-t border-line font-mono text-[12px] uppercase tracking-widest text-graphite">
          <p>© 2026 DEVSK Studio. All rights reserved.</p>

          <div className="flex gap-8">
            {LINKS.map((l) => (
              <Link key={l.href} to={l.href} data-cursor-hover className="hover:text-ink">
                {l.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <TbilisiClock />
            <div className="flex items-center gap-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  data-cursor-hover
                  className="flex h-9 w-9 items-center justify-center border border-ink text-ink transition-colors duration-300 hover:bg-ink hover:text-paper"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
