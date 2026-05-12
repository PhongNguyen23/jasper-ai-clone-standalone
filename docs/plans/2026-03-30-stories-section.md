# Stories Section Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Replace the existing carousel-based `StoriesSection` with a Jasper-style static customer stories mosaic that matches the live homepage section.

**Architecture:** Drive the section from typed local card data inside `StoriesSection.tsx`, render small stat cards and large testimonial cards with shared layout helpers, and switch the wrapper from a horizontal track to a responsive CSS grid. Keep all copy, links, and assets local so the section stays stable and testable.

**Tech Stack:** Next.js App Router, React 19, TypeScript strict, Next `Image`/`Link`, Tailwind-compatible inline CSS, Vitest + Testing Library.

---

### Task 1: Lock the new behavior with a failing test

**Files:**
- Create: `src/components/__tests__/StoriesSection.test.tsx`

**Step 1:** Assert the eyebrow, heading, CTA link, and 9 `article` cards for the mosaic layout.

**Step 2:** Run `npx vitest run src/components/__tests__/StoriesSection.test.tsx` and confirm it fails against the old carousel implementation.

### Task 2: Update reference docs

**Files:**
- Modify: `docs/research/components/StoriesSection.spec.md`
- Create: `docs/plans/2026-03-30-stories-section.md`

**Step 1:** Replace the stale slider spec with the live Jasper grid measurements, card order, asset mapping, and responsive notes.

**Step 2:** Save the execution plan so the implementation is auditable.

### Task 3: Rewrite the production component

**Files:**
- Modify: `src/components/StoriesSection.tsx`

**Step 1:** Remove carousel state, refs, and nav controls.

**Step 2:** Add typed data for six stat cards and three testimonial cards with corrected logos and links.

**Step 3:** Render a responsive grid with semantic `article` cards, preserving the live desktop spans and mobile stack order.

**Step 4:** Match the Jasper visual language for heading, CTA, card colors, spacing, and image treatment using local assets only.

### Task 4: Verify and clean up

**Files:**
- Test: `src/components/__tests__/StoriesSection.test.tsx`
- Verify: `src/components/StoriesSection.tsx`

**Step 1:** Run `npx vitest run src/components/__tests__/StoriesSection.test.tsx`.

**Step 2:** Run `npx eslint src/components/StoriesSection.tsx src/components/__tests__/StoriesSection.test.tsx`.

**Step 3:** Run `npm run build`.

**Step 4:** Report any unrelated repo-wide lint issues separately instead of modifying unrelated files.
