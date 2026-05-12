# CTASection Specification

## Overview
- **Target file:** `src/components/CTASection.tsx`
- **Interaction model:** static with paper texture background
- **Background:** Light cream / paper texture

## DOM Structure
```
section.cta_section (bg: paper texture over light cream, section padding)
  cta_contain (max-width container, centered)
    cta_header
      h2: "Ready to get started with Jasper?"
    cta_buttons (flex row, gap: 1.5rem, justify: center)
      "Start Free Trial" button (primary)
      "Get A Demo" button (secondary)
```

## Computed Styles

### Section
- background-color: #ffffdfc (cream/light yellow ~#fffdfc or flame-100)
- background-image: url('/images/paper-texture.webp')
- background-size: cover
- background-position: center
- padding-top: clamp(7rem → 11.25rem)
- padding-bottom: clamp(7rem → 11.25rem)

### cta_contain
- text-align: center
- max-width: 720px
- margin: 0 auto
- padding-left: var(--site--margin)
- padding-right: var(--site--margin)

### h2
- font-family: Feature, Georgia, serif
- font-size: clamp(2.5rem → 5rem) (display size)
- font-weight: 450
- line-height: 1.05
- letter-spacing: -0.03em
- color: #00063d
- margin-bottom: 2.5rem

### cta_buttons
- display: flex
- flex-direction: row
- flex-wrap: wrap
- gap: 1.5rem
- justify-content: center
- align-items: center

### "Start Free Trial" button
- background-color: #fa4028
- color: white
- border: 0.0625rem solid #fa4028
- border-radius: 100vw
- padding: 0.875rem 2rem
- font-size: 1.125rem
- font-weight: 500
- hover: bg #801a10

### "Get A Demo" button
- background-color: transparent
- color: #00063d
- border: 0.0625rem solid #00063d
- border-radius: 100vw
- padding: 0.875rem 2rem
- font-size: 1.125rem
- font-weight: 500
- hover: bg #00063d, color white

## Text Content
- H2: "Ready to get started with Jasper?"
- Button 1: "Start Free Trial" → /free-trial
- Button 2: "Get A Demo" → /demo

## Assets
- Background: `/images/paper-texture.webp`

## Responsive Behavior
- **Desktop:** Centered, large display heading, buttons side by side
- **Mobile:** Buttons stack vertically, heading at min clamp size
