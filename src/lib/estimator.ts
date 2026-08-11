import {
  AppWindow,
  Rocket,
  ShoppingBag,
  Workflow,
  type LucideIcon,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Data model                                                          */
/* ------------------------------------------------------------------ */

export type ScopeId = "landing" | "ecommerce" | "saas" | "automation";
export type BudgetId = "starter" | "standard" | "advanced" | "enterprise" | "flexible";
export type TimelineId = "asap" | "one-month" | "flexible";

export interface ScopeOption {
  id: ScopeId;
  label: string;
  blurb: string;
  tags: string[];
  /** Directional price band (USD) for the scope, before timeline weighting. */
  min: number;
  max: number;
  icon: LucideIcon;
}

export interface BudgetOption {
  id: BudgetId;
  label: string;
  subtext: string;
  min: number;
  max: number;
}

export interface TimelineOption {
  id: TimelineId;
  label: string;
  hint: string;
  /** Urgency weighting — shifts the estimate range up within the budget band. */
  multiplier: number;
}

export const SCOPE_OPTIONS: ScopeOption[] = [
  {
    id: "landing",
    label: "High-End Landing Page",
    blurb:
      "One page, engineered to convert — copy, design, and build to a polished launch.",
    tags: ["1–2 pages", "Copy + design", "CMS-ready"],
    min: 500,
    max: 1500,
    icon: Rocket,
  },
  {
    id: "ecommerce",
    label: "E-Commerce Store",
    blurb:
      "A full storefront with catalog, checkout, and the payment stack wired end to end.",
    tags: ["Catalog", "Payments", "Inventory"],
    min: 1200,
    max: 3000,
    icon: ShoppingBag,
  },
  {
    id: "saas",
    label: "Full SaaS Platform",
    blurb:
      "Multi-page product with auth, dashboards, billing, and a maintainable API.",
    tags: ["Auth", "Dashboards", "API"],
    min: 2500,
    max: 6000,
    icon: AppWindow,
  },
  {
    id: "automation",
    label: "Business Automation / API",
    blurb:
      "Turn manual workflows into automated systems and connect the tools you already use.",
    tags: ["Workflows", "Integrations", "CRM"],
    min: 800,
    max: 2500,
    icon: Workflow,
  },
];

export const BUDGET_OPTIONS: BudgetOption[] = [
  {
    id: "starter",
    label: "$500 – $1,000",
    subtext: "Starter / Essential Build",
    min: 500,
    max: 1000,
  },
  {
    id: "standard",
    label: "$1,000 – $2,500",
    subtext: "Standard Business Build",
    min: 1000,
    max: 2500,
  },
  {
    id: "advanced",
    label: "$2,500 – $5,000",
    subtext: "Advanced / Custom Solutions",
    min: 2500,
    max: 5000,
  },
  {
    id: "enterprise",
    label: "$5,000+",
    subtext: "Enterprise & Scalable Systems",
    min: 5000,
    max: 10000,
  },
  {
    id: "flexible",
    label: "Flexible / Not Sure",
    subtext: "Let's discuss options to fit your budget",
    min: 0,
    max: 0,
  },
];

export const TIMELINE_OPTIONS: TimelineOption[] = [
  {
    id: "asap",
    label: "ASAP · ~2 weeks",
    hint: "Expedited sprint",
    multiplier: 1.8,
  },
  {
    id: "one-month",
    label: "~1 month",
    hint: "Standard pace",
    multiplier: 1.15,
  },
  {
    id: "flexible",
    label: "Flexible",
    hint: "Best value",
    multiplier: 1.0,
  },
];

/* ------------------------------------------------------------------ */
/* Estimate engine                                                     */
/* ------------------------------------------------------------------ */

export interface EstimateRange {
  min: number;
  max: number;
}

/** Rounds to the nearest $100 — estimates are directional, not quotes. */
const roundHundred = (n: number): number => Math.round(n / 100) * 100;

/**
 * Directional estimate for a scope + budget + timeline combination.
 *
 * The range is the overlap of the scope band and the selected budget band,
 * and is ALWAYS capped at the budget tier's upper bound — urgency never
 * pushes the total past what the client said they'd spend. Urgency instead
 * lifts the lower bound within the band (e.g. $1,000–$2,500 + ASAP → $1,800–$2,500).
 * A "flexible" budget carries no ceiling, so the scope band rules on its own.
 */
export function estimateRange(
  scopeId: ScopeId,
  budgetId: BudgetId,
  timelineId: TimelineId,
): EstimateRange {
  const scope = SCOPE_OPTIONS.find((s) => s.id === scopeId);
  const budget = BUDGET_OPTIONS.find((b) => b.id === budgetId);
  const timeline = TIMELINE_OPTIONS.find((t) => t.id === timelineId);
  if (!scope || !budget || !timeline) return { min: 0, max: 0 };

  const isCustom = budget.id === "flexible";

  let baseMin: number;
  let baseMax: number;

  if (isCustom) {
    // No budget ceiling declared — the scope band is the whole story.
    baseMin = scope.min;
    baseMax = scope.max;
  } else {
    const overlapMin = Math.max(scope.min, budget.min);
    const overlapMax = Math.min(scope.max, budget.max);

    if (overlapMin <= overlapMax) {
      baseMin = overlapMin;
      baseMax = overlapMax;
    } else if (scope.min > budget.max) {
      // The scope costs more than this tier allows — cap at the tier's ceiling.
      baseMin = budget.max;
      baseMax = budget.max;
    } else {
      // The scope is cheaper than the tier — the honest scope range wins.
      baseMin = scope.min;
      baseMax = scope.max;
    }
  }

  let min = roundHundred(baseMin * timeline.multiplier);
  let max = roundHundred(baseMax * timeline.multiplier);

  if (!isCustom) {
    // Never exceed the client's declared ceiling.
    max = Math.min(max, budget.max);
    if (min > max) min = max;
  }

  return { min, max };
}

export const formatUSD = (n: number): string => `$${n.toLocaleString("en-US")}`;

/* ------------------------------------------------------------------ */
/* Contact form + validation                                           */
/* ------------------------------------------------------------------ */

export interface ContactForm {
  name: string;
  email: string;
  website: string;
  brief: string;
}

export type ContactField = keyof ContactForm;
export type ContactErrors = Partial<Record<ContactField, string>>;

export const INITIAL_CONTACT: ContactForm = {
  name: "",
  email: "",
  website: "",
  brief: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const URL_RE = /^https?:\/\/.+\..+/;

export function validateContact(form: ContactForm): ContactErrors {
  const errors: ContactErrors = {};

  if (form.name.trim().length < 2) {
    errors.name = "Please tell us your name.";
  }
  if (!EMAIL_RE.test(form.email.trim())) {
    errors.email = "That email doesn't look right yet.";
  }
  if (form.website.trim() !== "" && !URL_RE.test(form.website.trim())) {
    errors.website = "Include the full URL — e.g. https://yoursite.com";
  }
  if (form.brief.trim().length < 20) {
    const missing = Math.max(0, 20 - form.brief.trim().length);
    errors.brief = `Give us a little more context (${missing} more characters).`;
  }

  return errors;
}
