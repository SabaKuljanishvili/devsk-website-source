import fs from 'fs';
import os from 'os';
import path from 'path';
import type { Core } from '@strapi/strapi';

/* ------------------------------------------------------------------ */
/* Seed data — the three client projects.                             */
/* Images are downloaded from ImageKit and uploaded as Strapi media   */
/* so they can be replaced later from the admin dashboard.            */
/* ------------------------------------------------------------------ */

interface SeedImage {
  url: string;
  name: string;
}

interface SeedProject {
  client: string;
  category: string;
  year: string;
  tagline: string;
  demoUrl: string;
  problem: string;
  solution: string;
  metrics: { value: string; label: string }[];
  stack: { name: string; tier: 'frontend' | 'backend' }[];
  before: SeedImage;
  after: SeedImage;
}

const IMG = (file: string) =>
  `https://ik.imagekit.io/crimxotjf/DevskStudio/${file}`;

const SEED_PROJECTS: SeedProject[] = [
  {
    client: 'Meskhi 2000',
    category: 'Industrial · Manufacturing',
    year: '2026',
    tagline: 'Precision tooling & manufacturing since 2000',
    demoUrl: 'https://meskhi2000-test.netlify.app/',
    problem:
      "A Tbilisi workshop that has sharpened, ground and manufactured industrial tooling for 25 years was invisible online. The old site was a single-page text dump in Georgian — no catalogue, no clear capabilities, and no way to reach the workshop from a phone.",
    solution:
      "A bilingual (KA/EN) rebuild that finally speaks for the craft: photography-led capability cards for sharpening, custom manufacturing, PCD diamond tooling and engraving, a browsable product catalogue — and proof of precision up front (±0.001mm tolerance, 24h turnaround) so engineers trust the shop before the first call.",
    metrics: [
      { value: 'EST. 2000', label: 'Precision Tooling' },
      { value: '<0.9s', label: 'Load Time' },
      { value: '+120%', label: 'Conversion Rate' },
      { value: '24h', label: 'Inquiry Turnaround' },
    ],
    stack: [
      { name: 'React', tier: 'frontend' },
      { name: 'TypeScript', tier: 'frontend' },
      { name: 'Tailwind CSS', tier: 'frontend' },
      { name: '.NET Core', tier: 'backend' },
      { name: 'SQL Server', tier: 'backend' },
    ],
    before: {
      url: IMG('Screenshot%202026-08-11%20042516.png'),
      name: 'meskhi2000-before.png',
    },
    after: {
      url: IMG('Screenshot%202026-08-11%20042531.png'),
      name: 'meskhi2000-after.png',
    },
  },
  {
    client: 'Puri Guliani',
    category: 'Bakery · Hospitality',
    year: '2026',
    tagline: 'Artisanal bakery & kitchen, Tbilisi',
    demoUrl: 'https://puriguliani-test.netlify.app/',
    problem:
      "Tbilisi's artisanal bakery ran on an outdated jQuery slideshow — menus buried in full-page sections, a broken mobile experience, and none of the craft that defines it (slow ferments, fresh daily bakes) coming through at all.",
    solution:
      "A soft, minimalist site that feels like the bakery itself: the menu rebuilt as a filterable catalogue with live Georgian-lari pricing, a bilingual (KA/EN) story section, table reservations, and a calm mobile-first layout where the bread — not the browser — is the hero.",
    metrics: [
      { value: '48h', label: 'Dough Ferment' },
      { value: '30+', label: 'Daily Bakes' },
      { value: '10min', label: 'Hot Bakes Ready' },
      { value: '100%', label: 'Baked Fresh' },
    ],
    stack: [
      { name: 'Next.js', tier: 'frontend' },
      { name: 'React', tier: 'frontend' },
      { name: 'TypeScript', tier: 'frontend' },
      { name: 'Tailwind CSS', tier: 'frontend' },
      { name: 'Supabase', tier: 'backend' },
    ],
    before: {
      url: IMG('Screenshot%202026-08-11%20042549.png'),
      name: 'puriguliani-before.png',
    },
    after: {
      url: IMG('Screenshot%202026-08-11%20042541.png'),
      name: 'puriguliani-after.png',
    },
  },
  {
    client: 'Drury 188-189',
    category: 'Café · Hospitality',
    year: '2026',
    tagline: "London's highest-rated café — no wi-fi, walk-ins only",
    demoUrl: 'https://drury188189-test.netlify.app/',
    problem:
      "The café TripAdvisor ranks the best in London and Covent Garden was hiding behind a generic WordPress template — a stock Elementor layout that told none of the story that made Drury famous: no wi-fi, napkin-doodled walls, and walk-ins only since 2016.",
    solution:
      "A custom site with the café's own voice: a bold \u201cLondon's highest-rated café, no wi-fi\u201d statement, the real story of founders Ali & Cemal, a restless marquee that never sits still, and the menu served as an open PDF — built to load instantly on a phone outside the door.",
    metrics: [
      { value: '8+', label: 'Years Serving Covent Garden' },
      { value: '#1', label: 'TripAdvisor · London' },
      { value: '0', label: 'Wi-Fi Hotspots' },
      { value: '100%', label: 'Walk-ins Welcome' },
    ],
    stack: [
      { name: 'React', tier: 'frontend' },
      { name: 'TypeScript', tier: 'frontend' },
      { name: 'Tailwind CSS', tier: 'frontend' },
      { name: 'Vite', tier: 'frontend' },
      { name: '.NET Core', tier: 'backend' },
    ],
    before: {
      url: IMG('Screenshot%202026-08-11%20042617.png'),
      name: 'drury-before.png',
    },
    after: {
      url: IMG('Screenshot%202026-08-11%20042625.png'),
      name: 'drury-after.png',
    },
  },
];

/* ------------------------------------------------------------------ */
/* Admin account — created once from env vars (deployed environments). */
/* Credentials live ONLY in the host's dashboard (e.g. Render), never  */
/* in the repo. Skipped entirely when ADMIN_EMAIL / ADMIN_PASSWORD    */
/* are not set, so local dev keeps using the existing local admin.    */
/* ------------------------------------------------------------------ */

async function ensureAdminUser(strapi: Core.Strapi) {
  const email = process.env.ADMIN_EMAIL?.trim();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) {
    strapi.log.warn('⚠️ ADMIN_EMAIL / ADMIN_PASSWORD not set — skipping admin creation');
    return;
  }
  try {
    const exists = await strapi.admin.services.user.exists({ email });
    if (exists) {
      strapi.log.info(`👤 Admin "${email}" already exists — skipping`);
      return;
    }
    const superAdminRole = await strapi.admin.services.role.getSuperAdmin();
    await strapi.admin.services.user.create({
      email,
      firstname: 'DEVSK',
      lastname: 'Admin',
      isActive: true,
      roles: [superAdminRole.id],
      password,
      registrationToken: null,
    });
    strapi.log.info(`✅ Admin created from env: ${email}`);
  } catch (err) {
    strapi.log.error('Could not create admin from env: ' + err);
  }
}

/* Grant the public role read access to the project API. In Strapi v5 a
   permission row's existence is what allows the action, so we create them. */
async function enablePublicProjectRead(strapi: Core.Strapi) {
  try {
    const role = await strapi.db
      .query('plugin::users-permissions.role')
      .findOne({ where: { type: 'public' } });
    if (!role) return;
    for (const action of [
      'api::project.project.find',
      'api::project.project.findOne',
    ]) {
      const exists = await strapi.db
        .query('plugin::users-permissions.permission')
        .findOne({ where: { action, role: role.id } });
      if (!exists) {
        await strapi.db
          .query('plugin::users-permissions.permission')
          .create({ data: { action, role: role.id } });
      }
    }
    strapi.log.info('✅ Public read enabled for the project API');
  } catch (err) {
    strapi.log.warn('Could not enable public project permissions: ' + err);
  }
}

async function download(url: string, dest: string) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Download failed ${url}: ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(dest, buf);
}

async function uploadSeedImage(
  strapi: Core.Strapi,
  image: SeedImage
): Promise<number> {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'devsk-seed-'));
  const tmpPath = path.join(tmpDir, image.name);
  try {
    await download(image.url, tmpPath);
    const uploaded = await strapi.plugin('upload').service('upload').upload({
      data: { fileInfo: { name: image.name, alternativeText: image.name } },
      files: {
        filepath: tmpPath,
        originalFilename: image.name,
        mimetype: 'image/png',
        size: fs.statSync(tmpPath).size,
      },
    });
    const file = Array.isArray(uploaded) ? uploaded[0] : uploaded.files?.[0];
    return Number(file.id);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

async function seedProjects(strapi: Core.Strapi) {
  const count = await strapi.documents('api::project.project').count({});
  if (count > 0) {
    strapi.log.info('📦 Projects already seeded — skipping');
    return;
  }
  strapi.log.info('🌱 Seeding projects…');

  for (const p of SEED_PROJECTS) {
    const beforeId = await uploadSeedImage(strapi, p.before);
    const afterId = await uploadSeedImage(strapi, p.after);
    await strapi.documents('api::project.project').create({
      data: {
        client: p.client,
        category: p.category,
        year: p.year,
        tagline: p.tagline,
        demoUrl: p.demoUrl,
        problem: p.problem,
        solution: p.solution,
        metrics: p.metrics,
        stack: p.stack,
        beforeImage: beforeId,
        afterImage: afterId,
      },
      status: 'published',
    });
    strapi.log.info(`  ✅ Seeded ${p.client}`);
  }
}

export default {
  register() {},

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await enablePublicProjectRead(strapi);
    await seedProjects(strapi);
    await ensureAdminUser(strapi);
  },
};
