const ITEMS = [
  "Web Development",
  "Business Automation",
  "UI/UX Design",
  "SEO & Performance",
  "SaaS Platforms",
  "E-Commerce",
];

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div
      className="relative py-5 overflow-hidden border-y border-ink bg-ink text-paper"
      style={{ contain: "layout paint" }}
    >
      <div
        className="flex whitespace-nowrap animate-[marquee_28s_linear_infinite] will-change-transform"
        style={{ transform: "translateZ(0)", backfaceVisibility: "hidden" }}
      >
        {row.map((item, i) => (
          <span key={i} className="flex items-center mx-6 text-2xl font-medium font-display md:text-3xl">
            {item}
            <span className="mx-6 w-1.5 h-1.5 rounded-full bg-paper/40" />
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
