# TrustSection Specification

## Overview
- **Target file:** `src/components/TrustSection.tsx`
- **Interaction model:** static
- **Background:** Light (#f2f2f3 or white)

## DOM Structure
```
section.trust_section (bg light, section padding)
  trust_contain (max-width container)
    trust_layout (2-col grid: left=content, right=badge image)
      trust_content (left)
        h2: "Enterprise-grade security, quality outputs"
        p: body text
        cta: "Explore Trust →"
      trust_visual (right)
        img: trust.svg
```

## Computed Styles

### Section
- background-color: #f2f2f3 (light-200)
- padding-top: clamp(4rem → 7rem)
- padding-bottom: clamp(4rem → 7rem)

### trust_layout
- display: grid
- grid-template-columns: 1fr 1fr
- gap: 4rem
- align-items: center

### h2
- font-family: Feature, Georgia, serif
- font-size: 2.375rem
- font-weight: 450
- line-height: 1.1
- letter-spacing: -0.02em
- color: #00063d

### Body text
- font-size: 1.125rem
- line-height: 1.4
- color: #5e5d5f

### CTA link
- font-size: 1rem
- font-weight: 500
- color: #fa4028
- border-bottom: 0.0625rem solid #fa4028
- display: inline-flex
- align-items: center
- gap: 0.5rem

### trust badge image
- max-width: 400px
- width: 100%

## Text Content (verbatim)
- H2: "Enterprise-grade security, quality outputs"
- Body: "Enterprise-grade security and an LLM-agnostic architecture prioritize your data protection & privacy while providing superior quality marketing outputs."
- CTA: "Explore Trust" → /trust

## Assets
- `/images/trust.svg`
- `ArrowRightIcon` from icons.tsx

## Responsive Behavior
- **Desktop:** 2-col (content left, badge right)
- **Mobile:** Stack (badge top, content below)
- **Breakpoint:** 768px
