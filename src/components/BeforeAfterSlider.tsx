import { useRef, useState } from "react";
import type {
  KeyboardEvent as ReactKeyboardEvent,
  PointerEvent as ReactPointerEvent,
} from "react";
import { ChevronsLeftRight } from "lucide-react";

interface BeforeAfterSliderProps {
  /** The redesigned site (right / full-color side). */
  image: string;
  /** Optional real screenshot of the legacy site. When omitted, a desaturated version of `image` is used. */
  beforeImage?: string;
  alt: string;
  leftLabel: string;
  rightLabel: string;
  /** "corners" pins label chips to the top corners; "sides" shows persistent labels at the edges. */
  labelVariant?: "corners" | "sides";
}

export default function BeforeAfterSlider({
  image,
  beforeImage,
  alt,
  leftLabel,
  rightLabel,
  labelVariant = "corners",
}: BeforeAfterSliderProps) {
  const [pos, setPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(95, Math.max(5, pct)));
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    (e.target as Element).setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const stopDragging = () => {
    draggingRef.current = false;
  };

  const onKeyDown = (e: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPos((p) => Math.max(5, p - 4));
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setPos((p) => Math.min(95, p + 4));
    }
  };

  const labelCls =
    labelVariant === "corners"
      ? "pointer-events-none absolute top-3"
      : "pointer-events-none absolute inset-y-0 flex items-center";

  const chipCls =
    labelVariant === "corners"
      ? "px-2 py-1 font-mono text-[10px] uppercase tracking-widest"
      : "px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-widest writing-vertical-rl [writing-mode:vertical-rl]";

  return (
    <div
      ref={containerRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={stopDragging}
      onPointerLeave={stopDragging}
      className="relative aspect-[16/10] w-full select-none overflow-hidden border border-ink bg-line"
      style={{ touchAction: "pan-y" }}
    >
      {/* after (full color, beneath) */}
      <img
        src={image}
        alt={`${alt} — after`}
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* before (clipped — a real legacy screenshot, or a desaturated version of `image`) */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <img
          src={beforeImage ?? image}
          alt={`${alt} — before`}
          draggable={false}
          className={`h-full w-full object-cover ${beforeImage ? "" : "grayscale contrast-125 sepia-[0.25]"}`}
        />
      </div>

      {/* labels */}
      <span className={`${labelCls} left-3 ${chipCls} bg-ink text-paper`}>
        {leftLabel}
      </span>
      <span className={`${labelCls} right-3 ${chipCls} bg-signal text-white`}>
        {rightLabel}
      </span>

      {/* divider + handle */}
      <div
        className="absolute inset-y-0 w-[2px] -translate-x-1/2 bg-signal"
        style={{ left: `${pos}%` }}
      >
        <button
          type="button"
          role="slider"
          aria-label={`Compare before and after for ${alt}`}
          aria-valuemin={5}
          aria-valuemax={95}
          aria-valuenow={Math.round(pos)}
          onKeyDown={onKeyDown}
          data-cursor-hover
          className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full bg-signal text-white shadow-[0_0_0_4px_rgba(255,59,31,0.2)]"
        >
          <ChevronsLeftRight className="h-5 w-5" strokeWidth={1.8} />
        </button>
      </div>
    </div>
  );
}
