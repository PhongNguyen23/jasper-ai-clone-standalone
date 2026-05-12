# Solutions Section Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Add the Jasper "Marketing runs on content. Jasper automates how it's made." section to the homepage with clickable role pills and local assets.

**Architecture:** Build one client component that owns the active role state and renders the active visual composition from typed local data. Keep the section self-contained so it can drop into the existing section stack without changing global layout behavior.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, Next `Image`, Vitest, Testing Library

---

### Task 1: Lock the extracted spec

**Files:**
- Modify: `docs/research/components/SolutionsSection.spec.md`

**Step 1: Replace the stale spec with the current Jasper extraction**

Document the exact heading copy, pill labels, active-state colors, role-specific content, local assets, and desktop/mobile behavior from the live section.

**Step 2: Save the interaction model**

Record that the section is click-driven and that each pill swaps the active visual, CTA, and floating cursor emphasis.

### Task 2: Add minimal UI test coverage first

**Files:**
- Modify: `package.json`
- Create: `vitest.config.ts`
- Create: `src/test/setup.ts`
- Create: `src/components/__tests__/SolutionsSection.test.tsx`

**Step 1: Add a test runner**

Install `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, and `jsdom` as dev dependencies.

**Step 2: Write the failing test**

Assert that the section renders the heading and that clicking a different role pill swaps the active CTA/card content.

**Step 3: Run the targeted test and confirm failure**

Run: `npx vitest run src/components/__tests__/SolutionsSection.test.tsx`

### Task 3: Implement the section

**Files:**
- Create: `src/components/SolutionsSection.tsx`

**Step 1: Add typed local data for all 6 roles**

Include pill label, accent colors, CTA label/href, visual headline, portrait image, cursor image, and card copy.

**Step 2: Build the click-driven UI**

Render the centered header, wrapped pill controls, active visual collage, floating cursor badges, and responsive mobile layout.

**Step 3: Preserve the Jasper visual language**

Use the repo’s existing fonts, colors, and container spacing instead of introducing a second design system.

### Task 4: Wire the section into the homepage

**Files:**
- Modify: `src/app/page.tsx`

**Step 1: Import the new section**

Place it after `TabsSection` to match the current homepage build order.

### Task 5: Verify and tighten

**Files:**
- Verify: `src/components/SolutionsSection.tsx`
- Verify: `src/components/__tests__/SolutionsSection.test.tsx`
- Verify: `src/app/page.tsx`

**Step 1: Run the section test**

Run: `npx vitest run src/components/__tests__/SolutionsSection.test.tsx`

**Step 2: Run lint**

Run: `npm run lint`

**Step 3: Run production build**

Run: `npm run build`
