# Site LV Engenharia Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Static Next.js site for LV Engenharia: animated portfolio, per-project pages, qualifying form that hands the lead to WhatsApp.

**Architecture:** Next.js App Router with `output: 'export'`. Content lives in typed data files (`src/lib/site.ts`, `src/content/obras.ts`, `src/content/servicos.ts`). Animation layer: Lenis + GSAP ScrollTrigger; hero 3D with @react-three/fiber. No backend.

**Tech Stack:** Next.js 15, React 19, TypeScript, Tailwind CSS v4, GSAP 3 (+ScrollTrigger), lenis, three + @react-three/fiber + @react-three/drei, vitest.

**Spec:** `docs/superpowers/specs/2026-12-05-lv-engenharia-site-design.md`

## Global Constraints

- All UI copy in pt-BR; tone sober and technical; no superlatives, no invented numbers, testimonials, locations or awards.
- Colors only from tokens: grafite #15181B, aco #3A4249, concreto #A7A49E, gelo #ECECE8, branco #F8F8F6, latao #B8945A.
- Fonts: Archivo (variable, wdth 100–125) and IBM Plex Mono 400/500 via `next/font/google`.
- WhatsApp comercial: `5562995745335`; secundário `5562985106970`. Only via `src/lib/site.ts`.
- Site URL constant `https://www.lvengenharia.com.br` only in `src/lib/site.ts`.
- `null` data fields hide their UI block (CREA Lucas, email, obra local).
- Every animation must have a `prefers-reduced-motion` fallback; content must be present in static HTML.
- Media only from `public/media/**` and `public/brand/**` (prepared in Task 0); do not add stock or AI images.
- Each agent edits only the files listed in its task; shared files (`layout.tsx`, `globals.css`, `site.ts`, types) are changed only by Opus.

## Review Focus

1. Lead types accents, emojis, line breaks or `&`/`#` in "observações" → WhatsApp message arrives intact (test in Task 3: `buildWhatsAppMessage` round-trips through `decodeURIComponent`).
2. Phone typed with or without mask/DDD/+55 → normalized or rejected with clear message (test in Task 3: `normalizePhoneBR`).
3. User on mid-range Android over 4G → hero 3D must not block first paint; falls back to poster under `prefers-reduced-motion`, on `navigator.hardwareConcurrency <= 4`, or when WebGL is unavailable (Task 1).
4. JavaScript disabled / crawler → all text, nav and obra links visible (verified in Task 4 by grepping `out/*.html`).
5. Popup blockers / in-app Instagram browser → submit uses a real `<a href>` / `window.location` fallback, not only `window.open` (Task 3).

---

### Task 0 (Opus): Media, logo, scaffold, contracts

**Files:** `public/media/**`, `public/brand/logo.svg`, `public/brand/og.jpg`, project scaffold, `src/app/layout.tsx`, `src/app/globals.css`, `src/lib/site.ts`, `src/content/types.ts`, `src/content/obras.ts` (seeded), `src/content/servicos.ts`, `src/components/ui/*` primitives, `MEDIA.md`.

**Produces:**
- `site` object: `{ nome, url, whatsapp: { comercial, secundario }, endereco, instagram, responsaveis: { nome, titulo, crea: string|null }[] }`
- `Obra` type and `obras: Obra[]`, `getObra(slug)`, `servicos: Servico[]`
- `whatsappLink(number: string, text?: string): string`
- UI primitives: `<Reveal>` (line/mask reveal), `<Cota>` (animated dimension line), `<Button variant="primary|ghost">`, `<Container>`
- `MEDIA.md` listing every file in `public/media` with what it shows.

- [ ] Cut clean segments, encode MP4 720p + AVIF/WebP stills + posters; write `MEDIA.md`.
- [ ] Draw `logo.svg`; render OG image 1200×630.
- [ ] Scaffold Next + deps; tokens + fonts in `globals.css`/`layout.tsx`; Lenis provider.
- [ ] `npm run build` → exits 0 with placeholder pages.

### Task 1 (Sonnet S1): Home + 3D hero + motion

**Files:** `src/app/page.tsx`, `src/components/home/**`, `src/components/three/**`, `src/components/motion/**` (cursor, page transition).

**Consumes:** `site`, `obras`, `servicos`, UI primitives.

- [ ] Hero: R3F structure of pillars and slabs rising floor-by-floor driven by ScrollTrigger scroll progress, brass dimension line measuring height; dynamic-import with `ssr:false`; poster fallback per Review Focus 3.
- [ ] Sections in spec §6.1 order with copy rules from Global Constraints; services as interactive technical list (not equal cards).
- [ ] Custom cursor (desktop, pointer:fine only), page transition curtain.
- [ ] `npm run build` exits 0; no console errors on `/`.

### Task 2 (Sonnet S2): Obras

**Files:** `src/app/obras/page.tsx`, `src/app/obras/[slug]/page.tsx`, `src/components/obras/**`, `src/content/obras.ts` (copy fields only).

**Consumes:** `Obra`, `obras`, `getObra`, primitives.

- [ ] Index with category filter (client), each card plays video on hover/in-view.
- [ ] Detail page with `generateStaticParams`, `generateMetadata`, ficha técnica (carimbo), gallery + keyboard-accessible lightbox (Esc, arrows, focus trap), before/after slider (pointer + keyboard), next-obra link, CTA.
- [ ] Unknown slug → `notFound()`.
- [ ] `npm run build` exits 0 and emits `out/obras/<slug>/index.html` for all 4.

### Task 3 (Sonnet S3): Conversion, chrome, SEO

**Files:** `src/app/orcamento/**`, `src/components/orcamento/**`, `src/lib/lead.ts`, `src/lib/lead.test.ts`, `src/components/layout/Header.tsx`, `Footer.tsx`, `WhatsAppFab.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/not-found.tsx`, `src/app/politica-de-privacidade/page.tsx`, `src/components/seo/JsonLd.tsx`, `public/_headers`, `vercel.json`.

**Produces (`src/lib/lead.ts`):**
- `type Lead = { tipo, cidade, metragem, inicio, projeto, terreno, investimento, nome, whatsapp, observacoes? }`
- `normalizePhoneBR(input: string): string | null` → digits with DDD, 10–11 digits, strips +55
- `scoreLead(l: Lead): 'Alta' | 'Média' | 'Baixa'`
- `buildWhatsAppMessage(l: Lead): string` and `leadToWhatsAppUrl(l: Lead): string`

- [ ] Write `lead.test.ts`: `normalizePhoneBR('(62) 99574-5335') === '62995745335'`; `normalizePhoneBR('+55 62 99574 5335') === '62995745335'`; `normalizePhoneBR('1234') === null`; `scoreLead({inicio:'Imediato', investimento:'Acima de R$ 1,5 mi', projeto:'Sim', …}) === 'Alta'`; `scoreLead({inicio:'Ainda pesquisando', investimento:'Prefiro conversar', projeto:'Não', …}) === 'Baixa'`; `decodeURIComponent(new URL(leadToWhatsAppUrl(lead)).searchParams.get('text'))` contains `observacoes` with `ção & #1 😀\nlinha 2` intact; URL starts with `https://wa.me/5562995745335?text=`.
- [ ] Run `npx vitest run` → FAIL; implement; → PASS.
- [ ] Multi-step form per spec §7 (options verbatim), progress as cota, per-step validation with accessible errors, privacy checkbox, success screen with summary + "Abrir WhatsApp novamente" `<a href>`.
- [ ] Header (hide on scroll down), fullscreen mobile menu (focus trap, Esc), Footer "carimbo" per spec §6, WhatsApp FAB.
- [ ] metadata per page, sitemap, robots (AI crawlers allowed), JSON-LD GeneralContractor + FAQPage + Service, security headers (CSP allowing self, fonts, wa.me links).
- [ ] `npm run build` exits 0.

### Task 4 (Opus): Integrate, review, verify

- [ ] Review each task against spec + briefing; fix gaps.
- [ ] `npm run build`; `grep -L "<h1" out/**/*.html` returns nothing; text present in HTML.
- [ ] Browser check desktop + 390px mobile; screenshots to user.

### Task 5 (Codex): Security & code review

- [ ] `codex exec` read-only review of `src/`, `public/_headers`, `vercel.json`, `package.json`; Opus applies fixes; build again.
