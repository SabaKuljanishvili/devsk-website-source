/* ------------------------------------------------------------------ */
/* Strapi CMS client                                                   */
/* Fetches case studies from the Strapi backend and falls back to the */
/* bundled static data when Strapi is unreachable.                     */
/* ------------------------------------------------------------------ */

import { CASE_STUDIES, type CaseStudy, type StackItem } from "./caseStudies";

/**
 * Base URL of the Strapi server.
 * Defaults to the same-origin `/strapi` path, which Vite proxies to
 * http://localhost:1337 in dev (see vite.config.js). Override with
 * VITE_STRAPI_URL (e.g. a deployed Strapi) for production builds.
 */
export const STRAPI_URL = import.meta.env.VITE_STRAPI_URL ?? "/strapi";

type AnyRecord = Record<string, unknown>;

/** Strapi v5 returns media inline ({ id, url, ... }); v4 wrapped it in { data: {...} }. */
function mediaUrl(entry: unknown): string {
  if (!entry || typeof entry !== "object") return "";
  const e = entry as AnyRecord;
  const url = typeof e.url === "string" ? e.url : (e.data as AnyRecord)?.url;
  if (typeof url !== "string" || !url) return "";
  return url.startsWith("http") ? url : `${STRAPI_URL}${url}`;
}

/** Strapi v5 returns attributes flattened on the document; v4 wrapped them in `.attributes`. */
function attrs(doc: unknown): AnyRecord {
  if (!doc || typeof doc !== "object") return {};
  const d = doc as AnyRecord;
  return (d.attributes as AnyRecord) ?? d;
}

function mapProject(doc: unknown): CaseStudy {
  const a = attrs(doc);
  const metrics = Array.isArray(a.metrics)
    ? (a.metrics as AnyRecord[]).map((m) => ({
        value: String(m.value ?? ""),
        label: String(m.label ?? ""),
      }))
    : [];
  const stack = Array.isArray(a.stack)
    ? (a.stack as AnyRecord[])
        .map(
          (t): StackItem => ({
            name: String(t.name ?? ""),
            tier: t.tier === "backend" ? "backend" : "frontend",
          }),
        )
        .filter((t) => t.name)
    : [];

  return {
    id: String((doc as AnyRecord).documentId ?? (doc as AnyRecord).id ?? ""),
    client: String(a.client ?? ""),
    category: String(a.category ?? ""),
    year: String(a.year ?? ""),
    tagline: String(a.tagline ?? ""),
    demoUrl: String(a.demoUrl ?? "#"),
    problem: String(a.problem ?? ""),
    solution: String(a.solution ?? ""),
    metrics,
    stack,
    image: mediaUrl(a.afterImage),
    beforeImage: mediaUrl(a.beforeImage) || undefined,
    featured: Boolean(a.featured),
    sortOrder: typeof a.sortOrder === "number" ? a.sortOrder : 0,
  };
}

export async function fetchCaseStudies(): Promise<CaseStudy[]> {
  try {
    const url = `${STRAPI_URL}/api/projects?populate=beforeImage&populate=afterImage&populate=metrics&populate=stack&sort=featured:desc,sortOrder:asc,createdAt:asc`;
    const res = await fetch(url, { signal: AbortSignal.timeout(4000) });
    if (!res.ok) throw new Error(`Strapi responded ${res.status}`);
    const json = (await res.json()) as { data?: unknown[] };
    const list = Array.isArray(json.data) ? json.data.map(mapProject) : [];
    if (list.length === 0) throw new Error("No published projects in Strapi");
    return list;
  } catch {
    // Strapi offline or empty — serve the bundled case studies instead.
    return CASE_STUDIES;
  }
}
