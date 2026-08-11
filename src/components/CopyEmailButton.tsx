import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { AlertTriangle, Check, Copy } from "lucide-react";

const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

/**
 * The studio's public email — keep in sync with BOOKING_MAILTO in
 * ProjectEstimator.tsx so the whole site speaks one address.
 */
export const STUDIO_EMAIL = "kuljanisaba@gmail.com";

const TOAST_DURATION_MS = 3000;

interface ToastState {
  kind: "success" | "error";
  title: string;
  detail: string;
}

export default function CopyEmailButton() {
  const [toast, setToast] = useState<ToastState | null>(null);
  const [justCopied, setJustCopied] = useState(false);
  const dismissTimer = useRef<number | null>(null);
  const iconTimer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (dismissTimer.current) window.clearTimeout(dismissTimer.current);
      if (iconTimer.current) window.clearTimeout(iconTimer.current);
    },
    [],
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_EMAIL);
      setToast({
        kind: "success",
        title: "Copied to clipboard",
        detail: STUDIO_EMAIL,
      });
      setJustCopied(true);
      if (iconTimer.current) window.clearTimeout(iconTimer.current);
      iconTimer.current = window.setTimeout(() => setJustCopied(false), 1600);
    } catch {
      setToast({
        kind: "error",
        title: "Couldn't copy automatically",
        detail: "Select the address above and press ⌘C / Ctrl+C.",
      });
    }

    if (dismissTimer.current) window.clearTimeout(dismissTimer.current);
    dismissTimer.current = window.setTimeout(() => setToast(null), TOAST_DURATION_MS);
  };

  return (
    <MotionConfig reducedMotion="user">
      <button
        type="button"
        onClick={copy}
        data-cursor-hover
        className="inline-flex items-center gap-3 border border-ink bg-paper px-5 py-3 font-mono text-[12px] uppercase tracking-widest text-ink transition-colors duration-300 hover:bg-ink hover:text-paper"
      >
        <span aria-hidden className="transition-colors duration-300">
          {justCopied ? (
            <Check className="h-4 w-4 text-live" strokeWidth={2} />
          ) : (
            <Copy className="h-4 w-4" strokeWidth={1.6} />
          )}
        </span>
        {STUDIO_EMAIL}
      </button>

      <AnimatePresence>
        {toast && (
          <motion.div
            key={`${toast.kind}-${toast.title}`}
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="fixed bottom-5 right-5 z-[85] flex max-w-[calc(100vw-2.5rem)] items-center gap-3 border border-ink bg-ink px-4 py-3.5 text-paper shadow-[0_16px_40px_rgba(10,10,10,0.3)]"
          >
            <span
              aria-hidden
              className={`flex h-7 w-7 shrink-0 items-center justify-center ${
                toast.kind === "success" ? "bg-live" : "bg-signal"
              }`}
            >
              {toast.kind === "success" ? (
                <Check className="h-4 w-4 text-white" strokeWidth={2.2} />
              ) : (
                <AlertTriangle className="h-4 w-4 text-white" strokeWidth={2} />
              )}
            </span>
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-widest text-paper">
                {toast.title}
              </p>
              <p className="mt-0.5 truncate text-[12px] text-paper/85">
                {toast.detail}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
