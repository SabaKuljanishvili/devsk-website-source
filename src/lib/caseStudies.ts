/* ------------------------------------------------------------------ */
/* Case studies                                                        */
/* ------------------------------------------------------------------ */

export interface CaseMetric {
  value: string;
  label: string;
}

export interface StackItem {
  name: string;
  /** Visual grouping in the modal — frontend vs backend/database. */
  tier: "frontend" | "backend";
}

export interface CaseStudy {
  id: string;
  client: string;
  category: string;
  year: string;
  tagline: string;
  demoUrl: string;
  problem: string;
  solution: string;
  metrics: CaseMetric[];
  stack: StackItem[];
  /** Main image (card + modal hero) — the redesigned site. */
  image: string;
  /** Optional real screenshot of the legacy site, shown in the before/after slider. */
  beforeImage?: string;
  /** Renders as the large full-width card in the Work section. */
  featured?: boolean;
  /** Manual ordering within the Work grid (lower = first). */
  sortOrder?: number;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "meskhi-2000",
    client: "Meskhi 2000",
    category: "Industrial · Manufacturing",
    year: "2026",
    tagline: "Precision tooling & manufacturing since 2000",
    featured: true,
    sortOrder: 0,
    demoUrl: "https://meskhi2000-test.netlify.app/",
    problem:
      "A Tbilisi workshop that has sharpened, ground and manufactured industrial tooling for 25 years was invisible online. The old site was a single-page text dump in Georgian — no catalogue, no clear capabilities, and no way to reach the workshop from a phone.",
    solution:
      "A bilingual (KA/EN) rebuild that finally speaks for the craft: photography-led capability cards for sharpening, custom manufacturing, PCD diamond tooling and engraving, a browsable product catalogue — and proof of precision up front (±0.01mm tolerance, 24h turnaround) so engineers trust the shop before the first call.",
    metrics: [
      { value: "EST. 2000", label: "Precision Tooling" },
      { value: "<0.9s", label: "Load Time" },
      { value: "+120%", label: "Conversion Rate" },
      { value: "24h", label: "Inquiry Turnaround" },
    ],
    stack: [
      { name: "React", tier: "frontend" },
      { name: "TypeScript", tier: "frontend" },
      { name: "Tailwind CSS", tier: "frontend" },
      { name: ".NET Core", tier: "backend" },
      { name: "SQL Server", tier: "backend" },
    ],
    image:
      "https://ik.imagekit.io/crimxotjf/DevskStudio/Screenshot%202026-08-11%20042531.png",
    beforeImage:
      "https://ik.imagekit.io/crimxotjf/DevskStudio/Screenshot%202026-08-11%20042516.png",
  },
  {
    id: "puri-guliani",
    client: "Puri Guliani",
    category: "Bakery · Hospitality",
    year: "2026",
    tagline: "Artisanal bakery & kitchen, Tbilisi",
    featured: false,
    sortOrder: 1,
    demoUrl: "https://puriguliani-test.netlify.app/",
    problem:
      "Tbilisi's artisanal bakery ran on an outdated jQuery slideshow — menus buried in full-page sections, a broken mobile experience, and none of the craft that defines it (slow ferments, fresh daily bakes) coming through at all.",
    solution:
      "A soft, minimalist site that feels like the bakery itself: the menu rebuilt as a filterable catalogue with live Georgian-lari pricing, a bilingual (KA/EN) story section, table reservations, and a calm mobile-first layout where the bread — not the browser — is the hero.",
    metrics: [
      { value: "48h", label: "Dough Ferment" },
      { value: "30+", label: "Daily Bakes" },
      { value: "10min", label: "Hot Bakes Ready" },
      { value: "100%", label: "Baked Fresh" },
    ],
    stack: [
      { name: "Next.js", tier: "frontend" },
      { name: "React", tier: "frontend" },
      { name: "TypeScript", tier: "frontend" },
      { name: "Tailwind CSS", tier: "frontend" },
      { name: "Supabase", tier: "backend" },
    ],
    image:
      "https://ik.imagekit.io/crimxotjf/DevskStudio/Screenshot%202026-08-11%20042541.png",
    beforeImage:
      "https://ik.imagekit.io/crimxotjf/DevskStudio/Screenshot%202026-08-11%20042549.png",
  },
  {
    id: "drury-188-189",
    client: "Drury 188-189",
    category: "Café · Hospitality",
    year: "2026",
    tagline: "London's highest-rated café — no wi-fi, walk-ins only",
    featured: false,
    sortOrder: 2,
    demoUrl: "https://drury188189-test.netlify.app/",
    problem:
      "The café TripAdvisor ranks the best in London and Covent Garden was hiding behind a generic WordPress template — a stock Elementor layout that told none of the story that made Drury famous: no wi-fi, napkin-doodled walls, and walk-ins only since 2016.",
    solution:
      "A custom site with the café's own voice: a bold \u201cLondon's highest-rated café, no wi-fi\u201d statement, the real story of founders Ali & Cemal, a restless marquee that never sits still, and the menu served as an open PDF — built to load instantly on a phone outside the door.",
    metrics: [
      { value: "8+", label: "Years Serving Covent Garden" },
      { value: "#1", label: "TripAdvisor · London" },
      { value: "0", label: "Wi-Fi Hotspots" },
      { value: "100%", label: "Walk-ins Welcome" },
    ],
    stack: [
      { name: "React", tier: "frontend" },
      { name: "TypeScript", tier: "frontend" },
      { name: "Tailwind CSS", tier: "frontend" },
      { name: "Vite", tier: "frontend" },
      { name: ".NET Core", tier: "backend" },
    ],
    image:
      "https://ik.imagekit.io/crimxotjf/DevskStudio/Screenshot%202026-08-11%20042625.png",
    beforeImage:
      "https://ik.imagekit.io/crimxotjf/DevskStudio/Screenshot%202026-08-11%20042617.png",
  },
];

/* ------------------------------------------------------------------ */
/* Tech stack showcase                                                 */
/* ------------------------------------------------------------------ */

export interface TechItem {
  name: string;
  category: string;
  why: string;
}

export const TECH_STACK: TechItem[] = [
  {
    name: "Angular",
    category: "Frontend Framework",
    why: "A full-featured framework with dependency injection and strict typing built in — the backbone of our reactive single-page applications.",
  },
  {
    name: "ASP.NET Core",
    category: "Backend Engine",
    why: "A high-performance, cross-platform backend engine — we build REST APIs and N-Tier services on it for clients who need scale.",
  },
  {
    name: "TypeScript",
    category: "Core Language",
    why: "Types catch entire classes of bugs before they ship, so refactors stay fearless and the codebase scales.",
  },
  {
    name: "C#",
    category: "Backend Language",
    why: "Our primary backend language — expressive, type-safe, and at home in ASP.NET Core services and Unity work alike.",
  },
  {
    name: "Entity Framework Core",
    category: "Data Access Layer",
    why: "Object-relational mapping done right — clean data access over raw SQL, with migrations we can ship and roll back.",
  },
  {
    name: "MS SQL Server",
    category: "Database Architecture",
    why: "Schema design, complex queries (CTEs), and enterprise-grade reliability — the database behind our larger builds.",
  },
  {
    name: "Tailwind CSS",
    category: "Styling & Layout",
    why: "Utility-first CSS keeps designs consistent, fast to iterate, and free of framework-specific styling debt.",
  },
  {
    name: "Docker",
    category: "Containerization",
    why: "Every service ships as a container — identical environments from laptop to production, with one command.",
  },
  {
    name: "Figma",
    category: "Design & Prototyping",
    why: "Design and dev share one source of truth — we prototype in Figma before a single line of code.",
  },
];
