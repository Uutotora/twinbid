# TwinBid

Marketing site for TwinBid, an ad network for media buyers (CPC/CPM, Popunder /
Native / Banner / In-page Push, traffic filtering, spend and revenue analytics).

The repository holds **two independent builds of the same brand**. They are not
a migration — both are maintained, each has its own stack, its own design
system, and its own build command. Do not merge them or copy components between
them.

| | **v1 — Signal Editorial** | **v2 — Obsidian / Signal Cinema** |
| --- | --- | --- |
| Path | `app/` (repo root) | `v2/` |
| Stack | vinext (Next.js on Cloudflare Workers), RSC, SSR | Vite + React 19, client-only SPA |
| Canvas | Light "paper" + dark "carbon" themes, switchable | Dark cinematic only, single theme |
| Motion | GSAP ScrollTrigger via `app/components/MotionDirector.tsx` | GSAP inline in `v2/src/App.tsx` |
| Design system | `design-system/twinbid/MASTER.md` | `design-system/twinbid-obsidian/` |
| Build | `npm run build` (root) | `cd v2 && npm run build` |
| Deploy target | Cloudflare Workers via `.openai/hosting.json` | static `v2/dist/` |

**Read the matching `MASTER.md` before changing any UI.** The design systems are
the source of truth for color, type, motion, layout, and claim policy; they
override anything inferred from the code. For v2, `design-system/twinbid-obsidian/pages/v2.md`
overrides `design-system/twinbid-obsidian/MASTER.md`.

## Prerequisites

- Node.js `>= 22.13.0`
- Python 3 + Playwright (optional, only for the visual QA scripts)

## Quick start

```bash
# v1 — root app
npm install
npm run dev            # local dev on Workers runtime
npm run build          # produces dist/ (client, server, .openai)
npm test               # build + assert the server-rendered HTML

# v2 — standalone SPA
cd v2
npm install
npm run dev
npm run build          # produces v2/dist/
```

`HMR_POLLING=1 npm run dev` forces polling-based HMR when the filesystem does
not deliver FSEvents (sandboxed macOS environments).

## Structure

```
app/                       v1 site — RSC pages and components
  page.tsx                 full v1 marketing page
  layout.tsx               metadata, JSON-LD, theme bootstrap
  globals.css              v1 design tokens, themes, reduced-motion, safe areas
  components/
    Header.tsx             sticky nav + skip link
    ProductExperience.tsx  dashboard product proof
    FormatShowcase.tsx     ad-format story
    MotionDirector.tsx     GSAP ScrollTrigger orchestration
    ThemeSwitcher.tsx      ?theme=light | ?theme=carbon, persisted, pre-paint
v2/                        v2 site — independent Vite SPA
  src/App.tsx              entire v2 page, scene by scene
  src/styles.css           v2 tokens and scene styles
design-system/
  twinbid/MASTER.md        v1 rules (thesis, bidstream motif, themes, claims)
  twinbid-obsidian/
    MASTER.md              v2 base rules
    pages/v2.md            v2 page override — wins over MASTER.md
worker/index.ts            Cloudflare Worker entry for v1
build/sites-vite-plugin.ts copies .openai/hosting.json into the build output
db/                        Drizzle schema (intentionally empty) + D1 client
drizzle/                   generated migrations (npm run db:generate)
examples/d1/               opt-in D1 route + schema example, not wired into the site
tests/                     see below
public/                    v1 static assets (og images, brand mark)
.openai/hosting.json       hosting bindings (d1, r2, project id) — read by vite.config.ts
```

## Tests

- `tests/rendered-html.test.mjs` — Node test runner. Builds v1 and asserts the
  server-rendered HTML: required copy and claims, theme URLs, skip link,
  JSON-LD, no loading skeleton leaking into output. Also asserts CSS
  guarantees: `prefers-reduced-motion`, safe-area insets, `100svh`, no
  `transition: all`. Run with `npm test`.
- `tests/*_qa.py` — Playwright visual QA scripts, run manually, one per design
  revision (`visual_qa`, `v2_visual_qa`, `v3_visual_qa`, `v4_identity_qa`,
  `v5_identity_qa`, `section_qa`, `cross_browser_qa`, `v2_static_capture`).
  They screenshot and geometry-check sections; they are diagnostics, not CI.

## Working rules

These are enforced by the design systems and the test suite — an agent editing
this repo should treat them as hard constraints:

- Claims are restricted. Only publish what `MASTER.md` lists as verified (CPC/CPM,
  1M+ websites, 2B daily impressions, hundreds of ad networks, conversion
  tracking, analytics, traffic filtering, AI creative tools, +25% first deposit).
  Never invent logos, ROI figures, awards, certifications, or testimonials.
- No `transition: all`. Respect `prefers-reduced-motion` — every scroll effect
  must have a readable final state without motion.
- SVG icons only (Lucide), never emoji. Visible focus states. 4.5:1 contrast.
- Responsive at 375 / 768 / 1024 / 1440. No horizontal scroll on mobile.
- `db/schema.ts` stays empty until the site genuinely needs a database.
- `.openai/hosting.json` is required by `vite.config.ts`; edit its `d1`/`r2`
  fields rather than deleting the file.

## Design skills

UI work in this repo follows a pinned set of external design skills, recorded
with content hashes in `skills-lock.json`:

- [frontend-design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) — `anthropics/skills`
- [webapp-testing](https://github.com/anthropics/skills/blob/main/skills/webapp-testing/SKILL.md) — `anthropics/skills`
- [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/.claude/skills/ui-ux-pro-max/SKILL.md) — `nextlevelbuilder/ui-ux-pro-max-skill`
- [web-design-guidelines](https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/SKILL.md) — `vercel-labs/agent-skills`
- [react-best-practices](https://github.com/vercel-labs/agent-skills/blob/main/skills/react-best-practices/SKILL.md) — `vercel-labs/agent-skills`
- [composition-patterns](https://github.com/vercel-labs/agent-skills/blob/main/skills/composition-patterns/SKILL.md) — `vercel-labs/agent-skills`

## Commands

| Command | Effect |
| --- | --- |
| `npm run dev` | v1 local development |
| `npm run build` | v1 production build |
| `npm start` | serve the v1 build |
| `npm test` | v1 build + rendered-HTML assertions |
| `npm run lint` | ESLint, ignoring `dist` and `.next` |
| `npm run db:generate` | regenerate Drizzle migrations after schema changes |

---

для гуляева)
