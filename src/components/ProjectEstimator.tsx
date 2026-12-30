import { useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  type Variants,
} from "framer-motion";
import {
  ArrowRight,
  CalendarClock,
  Check,
  ChevronLeft,
  Loader2,
  Mail,
  Pencil,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import {
  BUDGET_OPTIONS,
  INITIAL_CONTACT,
  SCOPE_OPTIONS,
  TIMELINE_OPTIONS,
  estimateRange,
  formatUSD,
  validateContact,
  type BudgetId,
  type ContactErrors,
  type ContactField,
  type ContactForm,
  type EstimateRange,
  type ScopeId,
  type TimelineId,
} from "../lib/estimator";

/* ------------------------------------------------------------------ */
/* Configuration                                                       */
/* ------------------------------------------------------------------ */

/**
 * Cal.com / Calendly embed URL for the 30-minute discovery call.
 * Set this (e.g. "https://cal.com/devsk/30min" or a Calendly share link)
 * to render the live booking widget inside the modal. When empty, the
 * modal falls back to a styled "book directly" panel with a mailto CTA.
 */
const BOOKING_URL = "";

// Keep in sync with STUDIO_EMAIL in CopyEmailButton.tsx
const BOOKING_MAILTO = "kuljanisaba@gmail.com";

const STEP_LABELS = ["Scope", "Budget", "Timeline", "Contact", "Review"] as const;
const TOTAL_STEPS = STEP_LABELS.length;

/* ------------------------------------------------------------------ */
/* Motion tokens                                                       */
/* ------------------------------------------------------------------ */

const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

const slideVariants: Variants = {
  enter: (dir: number) => ({ x: dir * 56, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir * -56, opacity: 0 }),
};

const listVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: EASE } },
};

/* ------------------------------------------------------------------ */
/* Small presentational helpers                                        */
/* ------------------------------------------------------------------ */

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.25em] text-graphite">
      <span className="w-8 h-[1px] bg-ink" />
      {children}
    </p>
  );
}

function FieldLabel({
  htmlFor,
  children,
  required,
}: {
  htmlFor: string;
  children: ReactNode;
  required?: boolean;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1 block font-mono text-[11px] uppercase tracking-widest text-graphite"
    >
      {children}
      {required ? <span className="text-signal"> *</span> : null}
    </label>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-2 text-[12px] leading-snug text-signal">
      {message}
    </p>
  );
}

const inputBase =
  "w-full bg-transparent border-b border-ink py-3 text-[15px] text-ink " +
  "placeholder:text-graphite/50 focus:outline-none transition-colors duration-300";

const inputOk = "focus:border-signal";
const inputErr = "border-signal";

/* ------------------------------------------------------------------ */
/* Booking modal                                                       */
/* ------------------------------------------------------------------ */

function BookingModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.classList.add("menu-open");
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      document.body.classList.remove("menu-open");
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="booking-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-end justify-center bg-ink/60 p-0 sm:items-center sm:p-6"
          role="presentation"
        >
          <motion.div
            key="booking-dialog"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.35, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Book a 30-minute discovery call"
            className="relative w-full max-w-3xl border border-ink bg-paper sm:rounded-none"
          >
            <div className="flex items-center justify-between border-b border-ink px-6 py-4">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-graphite">
                <CalendarClock className="h-4 w-4 text-signal" strokeWidth={1.8} />
                30-Minute Discovery Call
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close booking dialog"
                data-cursor-hover
                className="p-2 text-graphite transition-colors hover:text-signal"
              >
                <X className="h-5 w-5" strokeWidth={1.6} />
              </button>
            </div>

            <div className="p-6 sm:p-10">
              {BOOKING_URL ? (
                <iframe
                  src={BOOKING_URL}
                  title="Book a 30-minute discovery call"
                  className="h-[560px] w-full border border-line bg-white"
                  loading="lazy"
                />
              ) : (
                <div className="flex flex-col items-center gap-6 py-6 text-center">
                  <div className="flex h-14 w-14 items-center justify-center border border-ink">
                    <CalendarClock className="h-7 w-7 text-signal" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl tracking-tightest text-ink">
                      Grab a slot that suits you
                    </h3>
                    <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-graphite">
                      Pick a time and we'll walk through your project, the right
                      stack, and a firm quote. No commitment — just clarity.
                    </p>
                  </div>
                  <ul className="flex flex-col gap-2 font-mono text-[12px] uppercase tracking-widest text-graphite">
                    <li>· What you're building</li>
                    <li>· Timeline & budget fit</li>
                    <li>· Next steps, spelled out</li>
                  </ul>
                  <a
                    href={`mailto:${BOOKING_MAILTO}?subject=${encodeURIComponent(
                      "Discovery call — DEVSK",
                    )}`}
                    data-cursor-hover
                    className="inline-flex items-center gap-3 bg-ink px-7 py-4 font-mono text-[12px] uppercase tracking-widest text-paper transition-colors duration-300 hover:bg-signal hover:text-white"
                  >
                    <Mail className="h-4 w-4" strokeWidth={1.8} />
                    Book via {BOOKING_MAILTO}
                  </a>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-graphite">
                    Free · no commitment · reply within 24h
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/* The estimator                                                       */
/* ------------------------------------------------------------------ */

interface OptionCardProps {
  selected: boolean;
  onClick: () => void;
  children: ReactNode;
}

function OptionCard({ selected, onClick, children }: OptionCardProps) {
  return (
    <motion.button
      type="button"
      variants={itemVariants}
      onClick={onClick}
      data-cursor-hover
      aria-pressed={selected}
      className={`group relative flex w-full items-start gap-4 border p-5 text-left transition-colors duration-300 ${
        selected
          ? "border-ink bg-ink text-paper"
          : "border-ink bg-transparent text-ink hover:bg-ink/[0.04]"
      }`}
    >
      <span
        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border transition-colors duration-300 ${
          selected
            ? "border-signal bg-signal"
            : "border-graphite group-hover:border-ink"
        }`}
      >
        {selected && <Check className="h-3 w-3 text-white" strokeWidth={3} />}
      </span>
      {children}
    </motion.button>
  );
}

type Step = number;

export default function ProjectEstimator() {
  const [step, setStep] = useState<Step>(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const [scopeId, setScopeId] = useState<ScopeId | null>(null);
  const [budgetId, setBudgetId] = useState<BudgetId | null>(null);
  const [timelineId, setTimelineId] = useState<TimelineId | null>(null);

  const [contact, setContact] = useState<ContactForm>(INITIAL_CONTACT);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState(false);

  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookCall, setBookCall] = useState(false);

  const panelRef = useRef<HTMLDivElement>(null);

  const estimate = useMemo<EstimateRange | null>(() => {
    if (!scopeId || !budgetId || !timelineId) return null;
    return estimateRange(scopeId, budgetId, timelineId);
  }, [scopeId, budgetId, timelineId]);

  const isCustomQuote = budgetId === "flexible";
  const estimateLabel = estimate
    ? isCustomQuote
      ? "Custom Quote"
      : `${formatUSD(estimate.min)} – ${formatUSD(estimate.max)}`
    : "";

  useEffect(() => {
    panelRef.current?.focus({ preventScroll: true });
  }, [step]);

  const scope = scopeId ? SCOPE_OPTIONS.find((s) => s.id === scopeId) : undefined;
  const budget = budgetId ? BUDGET_OPTIONS.find((b) => b.id === budgetId) : undefined;
  const timeline = timelineId
    ? TIMELINE_OPTIONS.find((t) => t.id === timelineId)
    : undefined;

  const canContinue =
    (step === 0 && scopeId !== null) ||
    (step === 1 && budgetId !== null) ||
    (step === 2 && timelineId !== null);

  const contactInvalid = touched && Object.keys(validateContact(contact)).length > 0;

  const progress = ((step + 1) / TOTAL_STEPS) * 100;

  const goNext = () => {
    if (step === 3) {
      const errs = validateContact(contact);
      setErrors(errs);
      setTouched(true);
      if (Object.keys(errs).length > 0) return;
    }
    if (step >= TOTAL_STEPS - 1) return;
    setDirection(1);
    setStep((s) => s + 1);
  };

  const goBack = () => {
    setDirection(-1);
    setStep((s) => Math.max(s - 1, 0));
  };

  const jumpTo = (target: Step) => {
    setDirection(target < step ? -1 : 1);
    setStep(target);
  };

  const setField = (field: ContactField, value: string) => {
    setContact((c) => ({ ...c, [field]: value }));
    if (touched) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async () => {
    if (status === "submitting") return;
    const errs = validateContact(contact);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      setTouched(true);
      setDirection(-1);
      setStep(3);
      return;
    }
    setStatus("submitting");
    // Simulated network latency — swap for a real fetch() to your endpoint.
    await new Promise<void>((resolve) => setTimeout(resolve, 1400));
    setStatus("success");
    if (bookCall) setBookingOpen(true);
  };

  const resetAll = () => {
    setStep(0);
    setDirection(1);
    setScopeId(null);
    setBudgetId(null);
    setTimelineId(null);
    setContact(INITIAL_CONTACT);
    setErrors({});
    setTouched(false);
    setStatus("idle");
    setBookCall(false);
  };

  const primaryBtn =
    "inline-flex items-center justify-center gap-2.5 bg-ink px-7 py-4 font-mono text-[12px] uppercase tracking-widest text-paper transition-all duration-300 enabled:shadow-[0_0_0_1px_rgba(255,59,31,0.45),0_0_26px_-8px_rgba(255,59,31,0.55)] hover:bg-signal hover:text-white hover:shadow-none disabled:cursor-not-allowed disabled:opacity-25 disabled:shadow-none disabled:hover:bg-ink disabled:hover:text-paper";

  const secondaryBtn =
    "inline-flex items-center justify-center gap-2 border border-ink px-5 py-4 font-mono text-[12px] uppercase tracking-widest text-ink transition-colors duration-300 hover:bg-ink hover:text-paper";

  const navRow = (
    <div className="mt-8 flex items-center justify-between gap-4">
      {step > 0 ? (
        <button type="button" onClick={goBack} data-cursor-hover className={secondaryBtn}>
          <ChevronLeft className="h-4 w-4" strokeWidth={1.8} />
          Back
        </button>
      ) : (
        <span />
      )}

      <button
        type="button"
        onClick={goNext}
        disabled={!canContinue}
        data-cursor-hover
        className={primaryBtn}
      >
        Continue
        <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
      </button>
    </div>
  );

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <div>
            <Eyebrow>
              <span className="text-signal">01</span> — Project scope
            </Eyebrow>
            <h3 className="mt-4 font-display text-2xl tracking-tightest text-ink md:text-3xl">
              What are we building?
            </h3>
            <p className="mt-2 text-[15px] text-graphite">
              Pick the closest fit — we'll shape the exact deliverables together.
            </p>

            <motion.div
              variants={listVariants}
              initial="hidden"
              animate="show"
              className="mt-7 flex flex-col gap-3"
            >
              {SCOPE_OPTIONS.map((s) => (
                <OptionCard
                  key={s.id}
                  selected={scopeId === s.id}
                  onClick={() => setScopeId(s.id)}
                >
                  <s.icon
                    className={`mt-0.5 h-5 w-5 shrink-0 transition-colors duration-300 ${
                      scopeId === s.id ? "text-signal" : "text-graphite"
                    }`}
                    strokeWidth={1.5}
                  />
                  <span className="flex-1">
                    <span
                      className={`block font-display text-[16px] tracking-tight ${
                        scopeId === s.id ? "text-paper" : "text-ink"
                      }`}
                    >
                      {s.label}
                    </span>
                    <span
                      className={`mt-1 block text-[13px] leading-relaxed ${
                        scopeId === s.id ? "text-paper/60" : "text-graphite"
                      }`}
                    >
                      {s.blurb}
                    </span>
                    <span className="mt-3 flex flex-wrap gap-2">
                      {s.tags.map((t) => (
                        <span
                          key={t}
                          className={`border px-2 py-1 font-mono text-[10px] uppercase tracking-widest ${
                            scopeId === s.id
                              ? "border-paper/25 text-paper/60"
                              : "border-line text-graphite"
                          }`}
                        >
                          {t}
                        </span>
                      ))}
                    </span>
                  </span>
                </OptionCard>
              ))}
            </motion.div>
          </div>
        );

      case 1:
        return (
          <div>
            <Eyebrow>
              <span className="text-signal">02</span> — Budget
            </Eyebrow>
            <h3 className="mt-4 font-display text-2xl tracking-tightest text-ink md:text-3xl">
              Where should the investment land?
            </h3>
            <p className="mt-2 text-[15px] text-graphite">
              Honest numbers help us propose the right scope — not the biggest one.
            </p>

            <motion.div
              variants={listVariants}
              initial="hidden"
              animate="show"
              className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2"
            >
              {BUDGET_OPTIONS.map((b) => (
                <OptionCard
                  key={b.id}
                  selected={budgetId === b.id}
                  onClick={() => setBudgetId(b.id)}
                >
                  <span className="flex-1">
                    <span
                      className={`block font-display text-[16px] tracking-tight ${
                        budgetId === b.id ? "text-paper" : "text-ink"
                      }`}
                    >
                      {b.label}
                    </span>
                    <span
                      className={`mt-1 block text-[13px] ${
                        budgetId === b.id ? "text-paper/60" : "text-graphite"
                      }`}
                    >
                      {b.subtext}
                    </span>
                  </span>
                </OptionCard>
              ))}
            </motion.div>
          </div>
        );

      case 2:
        return (
          <div>
            <Eyebrow>
              <span className="text-signal">03</span> — Timeline
            </Eyebrow>
            <h3 className="mt-4 font-display text-2xl tracking-tightest text-ink md:text-3xl">
              How soon do you need it live?
            </h3>
            <p className="mt-2 text-[15px] text-graphite">
              Urgency changes how we staff the sprint — and how the estimate lands.
            </p>

            <motion.div
              variants={listVariants}
              initial="hidden"
              animate="show"
              className="mt-7 flex flex-col gap-3"
            >
              {TIMELINE_OPTIONS.map((t) => (
                <OptionCard
                  key={t.id}
                  selected={timelineId === t.id}
                  onClick={() => setTimelineId(t.id)}
                >
                  <span className="flex-1">
                    <span
                      className={`block font-display text-[16px] tracking-tight ${
                        timelineId === t.id ? "text-paper" : "text-ink"
                      }`}
                    >
                      {t.label}
                    </span>
                    <span
                      className={`mt-1 block text-[13px] ${
                        timelineId === t.id ? "text-paper/60" : "text-graphite"
                      }`}
                    >
                      {t.hint}
                    </span>
                  </span>
                </OptionCard>
              ))}
            </motion.div>
          </div>
        );

      case 3:
        return (
          <div>
            <Eyebrow>
              <span className="text-signal">04</span> — Contact & brief
            </Eyebrow>
            <h3 className="mt-4 font-display text-2xl tracking-tightest text-ink md:text-3xl">
              Who are we talking to?
            </h3>
            <p className="mt-2 text-[15px] text-graphite">
              We reply within 24 hours — every submission gets a human answer.
            </p>

            <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <FieldLabel htmlFor="est-name" required>
                  Name
                </FieldLabel>
                <input
                  id="est-name"
                  type="text"
                  autoComplete="name"
                  value={contact.name}
                  onChange={(e) => setField("name", e.target.value)}
                  placeholder="Jane Doe"
                  className={`${inputBase} ${inputOk} ${errors.name ? inputErr : ""}`}
                />
                <FieldError id="est-name-error" message={errors.name} />
              </div>

              <div>
                <FieldLabel htmlFor="est-email" required>
                  Email
                </FieldLabel>
                <input
                  id="est-email"
                  type="email"
                  autoComplete="email"
                  value={contact.email}
                  onChange={(e) => setField("email", e.target.value)}
                  placeholder="jane@company.com"
                  className={`${inputBase} ${inputOk} ${errors.email ? inputErr : ""}`}
                />
                <FieldError id="est-email-error" message={errors.email} />
              </div>

              <div className="sm:col-span-2">
                <FieldLabel htmlFor="est-website">Website</FieldLabel>
                <input
                  id="est-website"
                  type="url"
                  autoComplete="url"
                  value={contact.website}
                  onChange={(e) => setField("website", e.target.value)}
                  placeholder="https://yoursite.com (optional)"
                  className={`${inputBase} ${inputOk} ${
                    errors.website ? inputErr : ""
                  }`}
                />
                <FieldError id="est-website-error" message={errors.website} />
              </div>

              <div className="sm:col-span-2">
                <FieldLabel htmlFor="est-brief" required>
                  Project brief
                </FieldLabel>
                <textarea
                  id="est-brief"
                  rows={4}
                  value={contact.brief}
                  onChange={(e) => setField("brief", e.target.value)}
                  placeholder="What's the project? Who's it for, and what does success look like?"
                  className={`${inputBase} ${inputOk} resize-none ${
                    errors.brief ? inputErr : ""
                  }`}
                />
                <FieldError id="est-brief-error" message={errors.brief} />
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={goBack}
                data-cursor-hover
                className={secondaryBtn}
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.8} />
                Back
              </button>

              <button
                type="button"
                onClick={goNext}
                disabled={contactInvalid}
                data-cursor-hover
                className={primaryBtn}
              >
                Continue
                <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
              </button>
            </div>
          </div>
        );

      case 4:
        return (
          <div>
            <Eyebrow>
              <span className="text-signal">05</span> — Your estimate
            </Eyebrow>
            <h3 className="mt-4 font-display text-2xl tracking-tightest text-ink md:text-3xl">
              Here's where it lands.
            </h3>
            <p className="mt-2 text-[15px] text-graphite">
              A directional range from your choices — the call firms it up.
            </p>

            {estimate && scope && budget && timeline ? (
              <>
                <motion.div
                  key={`${estimate.min}-${estimate.max}-${budgetId}-${timelineId}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: EASE, delay: 0.05 }}
                  className="relative mt-7 border border-ink bg-ink p-6 text-paper md:p-8"
                >
                  <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-paper/70">
                    <Sparkles className="h-3.5 w-3.5 text-signal" strokeWidth={1.8} />
                    Estimated investment
                  </span>
                  <span className="mt-3 block font-display text-4xl tracking-tightest md:text-5xl">
                    {isCustomQuote ? (
                      "Custom Quote"
                    ) : (
                      <>
                        {formatUSD(estimate.min)}
                        <span className="text-paper/35"> – </span>
                        {formatUSD(estimate.max)}
                      </>
                    )}
                  </span>
                  {isCustomQuote && (
                    <span className="mt-3 block text-[13px] text-paper/70">
                      We'll shape a tailored proposal around your scope and goals.
                    </span>
                  )}
                  {timeline.id === "asap" ? (
                    <span className="mt-4 inline-flex items-center gap-2 border border-paper/25 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-paper/85">
                      <Zap className="h-3.5 w-3.5 text-signal" fill="currentColor" />
                      Optimized for expedited 2-week delivery window
                    </span>
                  ) : (
                    <span className="mt-3 block text-[13px] text-paper/70">
                      {timeline.id === "one-month"
                        ? "Standard one-month delivery — no rush premium."
                        : "Flexible timeline — no urgency premium applied."}
                    </span>
                  )}
                </motion.div>

                <div className="mt-6 flex flex-col gap-3">
                  {[
                    { label: "Scope", value: scope.label, target: 0 },
                    { label: "Budget", value: budget.label, target: 1 },
                    { label: "Timeline", value: timeline.label, target: 2 },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between gap-4 border-b border-line pb-3"
                    >
                      <span className="font-mono text-[11px] uppercase tracking-widest text-graphite">
                        {row.label}
                      </span>
                      <span className="flex items-center gap-3 text-[14px] text-ink">
                        {row.value}
                        <button
                          type="button"
                          onClick={() => jumpTo(row.target)}
                          data-cursor-hover
                          aria-label={`Edit ${row.label.toLowerCase()}`}
                          className="inline-flex items-center gap-1 border border-line px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-graphite transition-colors duration-300 hover:border-ink hover:text-ink"
                        >
                          <Pencil className="h-3 w-3" strokeWidth={1.8} />
                          Edit
                        </button>
                      </span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-graphite">
                      Contact
                    </span>
                    <span className="flex items-center gap-3 text-[14px] text-ink">
                      {contact.name || contact.email}
                      <button
                        type="button"
                        onClick={() => jumpTo(3)}
                        data-cursor-hover
                        aria-label="Edit contact details"
                        className="inline-flex items-center gap-1 border border-line px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-graphite transition-colors duration-300 hover:border-ink hover:text-ink"
                      >
                        <Pencil className="h-3 w-3" strokeWidth={1.8} />
                        Edit
                      </button>
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={bookCall}
                  onClick={() => setBookCall((v) => !v)}
                  data-cursor-hover
                  className="mt-6 flex w-full items-center gap-4 border border-ink p-4 text-left transition-colors duration-300 hover:bg-ink/[0.04]"
                >
                  <span
                    className={`relative inline-flex h-6 w-11 shrink-0 items-center border transition-colors duration-300 ${
                      bookCall ? "border-signal bg-signal" : "border-ink bg-transparent"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 bg-ink transition-all duration-300 ${
                        bookCall ? "translate-x-[22px] bg-white" : "translate-x-1"
                      }`}
                    />
                  </span>
                  <span className="flex-1">
                    <span className="block text-[14px] text-ink">
                      Book a free 30-min call after submitting
                    </span>
                    <span className="mt-0.5 block text-[12px] text-graphite">
                      Opens the scheduling widget so we can firm up the quote.
                    </span>
                  </span>
                </button>
              </>
            ) : null}

            <div className="mt-8 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={goBack}
                data-cursor-hover
                className={secondaryBtn}
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.8} />
                Back
              </button>

              <button
                type="button"
                onClick={handleSubmit}
                disabled={status === "submitting"}
                data-cursor-hover
                className={`${primaryBtn} min-w-[180px]`}
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.8} />
                    Sending…
                  </>
                ) : (
                  <>
                    Get my estimate
                    <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                  </>
                )}
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const successView = (
    <div className="flex flex-col items-center py-8 text-center">
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.45, ease: EASE }}
        className="flex h-16 w-16 items-center justify-center bg-signal"
      >
        <Check className="h-8 w-8 text-white" strokeWidth={2.2} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE, delay: 0.12 }}
        className="mt-6"
      >
        <h3 className="font-display text-2xl tracking-tightest text-ink md:text-3xl">
          Estimate locked in.
        </h3>
        <p className="mt-2 text-[15px] text-graphite">
          We'll reply within 24 hours with a firm quote. If anything's unclear,
          we'll ask — not assume.
        </p>
      </motion.div>

      {estimate && scope && budget && timeline ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE, delay: 0.2 }}
          className="mt-7 w-full border border-ink p-5"
        >
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-graphite">
                Scope
              </p>
              <p className="mt-1 text-[14px] text-ink">{scope.label}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-graphite">
                Budget
              </p>
              <p className="mt-1 text-[14px] text-ink">{budget.label}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-graphite">
                Timeline
              </p>
              <p className="mt-1 text-[14px] text-ink">{timeline.label}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-graphite">
                Estimate
              </p>
              <p className="mt-1 font-display text-[14px] tracking-tight text-signal">
                {estimateLabel}
              </p>
            </div>
          </div>
        </motion.div>
      ) : null}

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE, delay: 0.28 }}
        className="mt-8 flex flex-col gap-3 sm:flex-row"
      >
        <button
          type="button"
          onClick={() => setBookingOpen(true)}
          data-cursor-hover
          className={primaryBtn}
        >
          <CalendarClock className="h-4 w-4" strokeWidth={1.8} />
          Schedule my free call
        </button>
        <button
          type="button"
          onClick={resetAll}
          data-cursor-hover
          className={secondaryBtn}
        >
          Start another estimate
        </button>
      </motion.div>
    </div>
  );

  return (
    <MotionConfig reducedMotion="user">
      <div
        id="contact-form"
        className="relative border border-ink bg-paper"
      >
        {/* header */}
        <div className="border-b border-ink px-6 pb-5 pt-6 md:px-8">
          <div className="flex items-center justify-between gap-4">
            <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-graphite">
              <span className="w-8 h-[1px] bg-ink" />
              Project Estimator<span className="text-signal">.</span> DEVSK
            </p>
            <p className="font-mono text-[11px] uppercase tracking-widest text-graphite">
              Step {String(step + 1).padStart(2, "0")} /{" "}
              {String(TOTAL_STEPS).padStart(2, "0")}
            </p>
          </div>

          <div className="mt-4 h-[2px] w-full bg-line">
            <motion.div
              className="h-full bg-ink"
              initial={false}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: EASE }}
            />
          </div>
        </div>

        {/* body */}
        <div className="px-6 py-7 md:px-8 md:py-8">
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.div
              key={status === "success" ? "success" : step}
              ref={panelRef}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.32, ease: EASE }}
              tabIndex={-1}
              className="focus:outline-none"
            >
              {status === "success" ? successView : renderStep()}
            </motion.div>
          </AnimatePresence>

          {status === "idle" && step < 3 ? navRow : null}
        </div>
      </div>

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </MotionConfig>
  );
}
