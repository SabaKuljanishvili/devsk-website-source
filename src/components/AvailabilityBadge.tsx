export default function AvailabilityBadge() {
  return (
    <span className="inline-flex w-fit items-center gap-2.5 border border-ink bg-paper px-3.5 py-2 font-mono text-[10px] uppercase tracking-widest text-graphite md:text-[11px]">
      <span className="relative flex h-2 w-2 shrink-0" aria-hidden>
        <span className="live-ping absolute inline-flex h-full w-full rounded-full bg-live" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-live" />
      </span>
      Available for Q3/Q4 Projects
      <span className="text-graphite/70" aria-hidden>
        ·
      </span>
      <span className="text-signal">2 Slots Remaining</span>
    </span>
  );
}
