import { Workflow, Globe2, SearchCheck, Sparkles } from "lucide-react";

export const SERVICES = [
  {
    slug: "business-automation",
    n: "01",
    icon: Workflow,
    title: "Business Automation",
    text: "Turn manual workflows into automated systems that save your team time.",
    description:
      "We map the repetitive, manual parts of your operation — data entry, approvals, follow-ups, reporting — and replace them with systems that run on their own. Less busywork for your team, fewer errors, faster turnaround for your customers.",
    included: [
      "Custom CRM & Dashboard Systems",
      "RESTful API & Webhook Integrations",
      "Database Architecture (SQL / Supabase)",
      "Automated Business Workflows",
      "C# / ASP.NET Core backends engineered for scale",
      "Workflow audit, documentation & team handover",
    ],
    examples: [
      { title: "Order-to-invoice pipeline", blurb: "Automated an e-commerce brand's order, stock, and invoicing flow — cut manual processing by 80%.", tag: "C# / .NET Core" },
      { title: "Client onboarding CRM", blurb: "Built a self-serve onboarding CRM that replaced a 12-step manual checklist.", tag: "React Dashboard" },
      { title: "Reporting dashboard", blurb: "A live dashboard pulling from 3 separate tools into one weekly report, generated automatically.", tag: "SQL / Supabase" },
    ],
  },
  {
    slug: "web-development",
    n: "02",
    icon: Globe2,
    title: "High-End Web Development",
    text: "Concept, design, and development — end to end, to a polished launch.",
    description:
      "A full product cycle handled by one team — strategy, design, and engineering — so nothing gets lost in translation between agencies. We build fast, modern sites and platforms that hold up under real traffic and real use.",
    included: [
      "Discovery, sitemap, and technical planning",
      "Custom design system, not a template",
      "Responsive front-end build with motion and polish",
      "CMS or custom back-end, as the project needs",
      "Performance, security, and launch support",
    ],
    examples: [
      { title: "Online store rebuild", blurb: "Rebuilt a slow storefront on a modern stack — load times dropped from 4.2s to under 1s.", tag: "React / Vite" },
      { title: "Corporate platform", blurb: "A multi-page corporate site with a custom CMS the client's team runs without a developer.", tag: "Next.js / CMS" },
      { title: "SaaS front-end", blurb: "Built the customer-facing web app for an early-stage SaaS product from Figma to production.", tag: "React / TypeScript" },
    ],
  },
  {
    slug: "seo-technical-support",
    n: "03",
    icon: SearchCheck,
    title: "SEO & Technical Support",
    text: "Technically flawless, continuously optimised, ranking where it should.",
    description:
      "Design gets people to stay; technical SEO gets them there in the first place. We handle the ongoing, unglamorous work — site speed, structured data, crawlability, monitoring — so your site keeps ranking as it grows.",
    included: [
      "Technical SEO audit and fixes",
      "Core Web Vitals and speed optimisation",
      "Structured data and metadata",
      "Ongoing monitoring and monthly reporting",
      "Priority bug fixes and uptime support",
    ],
    examples: [
      { title: "Recovery after a migration", blurb: "Restored organic traffic within 6 weeks after a botched platform migration by a previous agency.", tag: "Technical SEO" },
      { title: "Core Web Vitals fix", blurb: "Took a client from failing all three Core Web Vitals to passing all three within a sprint.", tag: "Performance" },
      { title: "Ongoing retainer", blurb: "Monthly technical maintenance and reporting for a content-heavy publishing site.", tag: "Monitoring" },
    ],
  },
  {
    slug: "ui-ux-design",
    n: "04",
    icon: Sparkles,
    title: "Premium UI/UX Design",
    text: "Refined visuals built around how your users actually think and move.",
    description:
      "Good design is a business decision, not decoration. We design interfaces around how people actually behave — where they hesitate, what they skip, what makes them trust a brand enough to buy from it.",
    included: [
      "User research and competitive audit",
      "Wireframes and information architecture",
      "A full visual design system and UI kit",
      "Interaction and motion design",
      "Developer-ready handoff files",
    ],
    examples: [
      { title: "Full brand + UI system", blurb: "Designed a complete visual identity and UI kit later re-used across web, app, and print.", tag: "Figma / Identity" },
      { title: "Checkout redesign", blurb: "Redesigned a cluttered checkout flow — cart abandonment dropped by a third.", tag: "UI / UX" },
      { title: "Design system", blurb: "Built a component library that let the client's own team ship new pages without a designer.", tag: "Design System" },
    ],
  },
];

export const getService = (slug) => SERVICES.find((s) => s.slug === slug);
