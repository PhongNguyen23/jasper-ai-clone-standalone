# CustomerSuccessSection Specification

## Overview
- **Target file:** `src/components/CustomerSuccessSection.tsx`
- **Interaction model:** static with scroll-reveal
- **Background:** Dark navy (#00063d)

## DOM Structure
```
section.cs_section (bg #00063d, section-main padding)
  cs_contain (max-width container)
    cs_layout (2-col grid: left=content, right=image)
      cs_content (left, flex-col, gap: 2rem)
        cs_eyebrow: "Built for scale, backed by experts" label
        h2: "Built for scale, backed by experts"
        p: body text
        cs_cta: "Explore Customer Success →"
      cs_visual (right, aspect-ratio approx)
        img: platform-cs.avif
```

## Computed Styles

### Section
- background-color: #00063d
- padding-top: clamp(4rem → 7rem)
- padding-bottom: clamp(4rem → 7rem)

### cs_layout
- display: grid
- grid-template-columns: 1fr 1fr
- gap: 4rem (space-8)
- align-items: center

### h2
- font-family: Feature, Georgia, serif
- font-size: 2.375rem (h2)
- font-weight: 450
- line-height: 1.1
- letter-spacing: -0.02em
- color: white

### Body text
- font-size: 1.125rem (text-large)
- line-height: 1.4
- color: rgba(255,255,255,0.75)

### CTA link
- color: white
- font-weight: 500
- text-decoration: none
- display: inline-flex
- align-items: center
- gap: 0.5rem
- border-bottom: 0.0625rem solid rgba(255,255,255,0.5)
- padding-bottom: 0.125rem
- hover: border-bottom-color: white

### cs_visual
- border-radius: 1rem
- overflow: hidden
- aspect-ratio: 4/3

### Image
- width: 100%
- height: 100%
- object-fit: cover

## Text Content (verbatim)
- H2: "Built for scale, backed by experts"
- Body: "Jasper's Customer Success team and community of Content Engineers help you design smarter workflows, optimize your pipelines, and scale transformation across your org. You're not just adopting AI — you're building a better way to work."
- CTA: "Explore Customer Success"
- Link: /customer-success

## Assets
- Image: `/images/platform-cs.avif`
- `ArrowRightIcon` from icons.tsx

## Responsive Behavior
- **Desktop:** 2-column grid (content left, image right)
- **Mobile:** Stack (image on top, content below)
- **Breakpoint:** 768px
