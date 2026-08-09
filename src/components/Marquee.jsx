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
    <div className="relative border-y border-ink bg-ink text-paper overflow-hidden py-5">
      <div className="flex whitespace-nowrap animate-[marquee_28s_linear_infinite] will-change-transform">
        {row.map((item, i) => (
          <span key={i} className="flex items-center font-display text-2xl md:text-3xl font-medium mx-6">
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
