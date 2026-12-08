# QuantumAtlas — working rules for Claude

QuantumAtlas (quantumatlas.in) is a free quantum computing encyclopedia: lessons, an
encyclopedia layer (dictionary, algorithms, papers, people, companies, hardware) and
interactive tools in one place. Next.js 14 App Router + TypeScript + Tailwind, deployed
from `main` on Vercel. The owner is a one-person team and talks in Tamil/Tanglish.

Read `docs/MASTER_PLAN.md` before starting any content work. It holds the full goal and
the progress tracker. Update its tracker in the same commit as the work.

## Why the rules below exist

AdSense was rejected (about Sep 2026) for **thin content** and **content copied from
other sites**. The owner will finish the master plan first and only then re-apply.
Every page must survive a reviewer asking "is this page valuable, and is it original?"

## Content rules (every page, no exceptions)

1. **Survival rule:** each page has something a reader cannot get by pasting its title
   into a search engine: a worked example with real numbers, a number with its source,
   or a tool.
2. **No thin pages.** Word targets (substance, not padding):
   - Lessons, pillar guides, data pages: 5,000+ words
   - Lab and calculator pages (tool + guides): 2,500–5,000
   - Dictionary, people, companies, hardware entries: 1,500–2,500
   - Anything that stays under 1,000 words is expanded, merged or removed.
   Length comes from worked examples, derivations, tables and practice questions —
   never from repetition or filler.
3. **No copied text.** Never paste or closely paraphrase Wikipedia, vendor pages,
   textbooks or other sites. Write fresh explanations; quote only short attributed lines.
4. **Sources:** facts about companies, people, funding, dates and hardware numbers come
   only from official or primary pages that were actually opened. Anything else is
   marked "not opened" / "cited from memory". No number without a source.
5. **Honest labels:** the site's own simulations are labelled as simulations. Qiskit,
   Cirq and PennyLane code that was not run is labelled "not run".
6. Every page shows a last-reviewed date and links to its sources.
7. No investment advice, no medical claims, no invented rankings or scores. Claims by
   makers are labelled as claims. People/company entries stay neutral and factual.
8. **Avoid the AI-content look:** no generic intros ("In today's rapidly evolving…"),
   no filler summaries, no hype words. Plain, specific, checkable sentences. Claude
   drafts; the owner reviews and adds their own experience and India angle before publish.

## Shipping rules

- Grow in batches of about 8–10 pages, a few days apart (mass-produced content risk).
- After each batch: build, deploy, resubmit sitemap, check Search Console.
- A new section joins the sitemap/header/footer only once it has 10+ live pages.
- Work on a branch, open a PR to `main`; the owner merges.

## Code conventions

- Content lives in `lib/content/*.ts` (data) with one dynamic route per section.
- Labs: register once in `lib/content/labsRegistry.ts` — Header, Footer, Tools, `/labs`,
  Search and the sitemap read from it. A lab with guides also needs one line in
  `labGuideSlugs` in `app/sitemap.ts`.
- Each lab = `components/<Name>Lab.tsx`, `components/<Name>Tables.tsx`,
  `lib/quantum/<engine>.ts`, `lib/content/<name>Guides.ts`, `app/<route>/page.tsx` and
  `app/<route>/[slug]/page.tsx`. When copying a lab as a template, re-point **every**
  import (guides, tables, engine) and the canonical URL — copy-paste mistakes here
  broke three labs before.
- Check with `npx tsc --noEmit` and `npx next build` before pushing.
