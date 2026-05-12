# PlatformSection Specification

## Overview
- **Target file:** `src/components/PlatformSection.tsx`
- **Interaction model:** static layout + subtle card hover motion
- **Live section class:** `platform_wrap`
- **Placement:** below the trust marquee

## Live Visual Summary
- White section with generous vertical space
- Mono eyebrow on a pale blush rectangle
- Large centered serif heading
- Centered body copy in navy
- Solid navy CTA button
- Three pastel cards in a single desktop row
- Each card contains:
  - serif heading at top
  - large illustration panel
  - short description at the bottom
  - compact arrow affordance at lower-right

## Computed Styles

### Section
- desktop:
  - width: `1440px`
  - height: `991.492px`
  - position: `relative`
- mobile:
  - width: `390px`
  - height: `1754.977px`

### Eyebrow
- selector: `.g_eyebrow_wrap`
- desktop:
  - width: `177.281px`
  - height: `16.172px`
  - centered
- mobile:
  - same text but narrower section width
- text content: `The Jasper Platform`
- visual style from screenshot: mono label on pale blush background

### Heading
- selector: `.platform_wrap .g_heading`
- desktop:
  - font-family: `Feature, Georgia, sans-serif`
  - font-size: `54px`
  - font-weight: `450`
  - line-height: `56.7px`
  - letter-spacing: `-1.62px`
  - color: `rgb(0, 6, 61)`
- mobile:
  - font-size: `38px`
  - line-height: `39.9px`
  - letter-spacing: `-1.14px`

### Body copy
- desktop:
  - width: `821.758px`
  - height: `79.359px`
  - font-family: `"ABC ROM", Arial, sans-serif`
  - font-size: `16px`
  - font-weight: `450`
  - line-height: `22.4px`
  - letter-spacing: `-0.16px`
  - color: `rgb(0, 6, 61)`
- mobile:
  - width: `358px`
  - height: `191.352px`

### CTA
- desktop:
  - width: `213.484px`
  - height: `45.688px`
  - text: `Explore the platform`
  - visually rendered as a solid navy button with white text
- mobile:
  - width remains visually similar but centered under body copy

### Card titles
- desktop:
  - width per card title row: `442.664px`
  - heading inset: `12px` horizontal padding
  - heading font-family: `Feature, Georgia, sans-serif`
  - heading font-size: `38px`
  - heading line-height: `38px`
  - heading letter-spacing: `-0.76px`
  - color: `rgb(0, 6, 61)`
- mobile:
  - cards stack vertically
  - headings stay large and serif

## Card Layout
- Desktop: 3 columns
- Mobile: 1 column
- Visual structure:
  - pastel card shell
  - serif title band at top
  - large illustration zone
  - bottom utility row with description and arrow

## Card Content

### Card 1
- Title: `Agents`
- Image: `/images/platform-canvas.avif`
- Description: `Purpose-built agents that execute end-to-end marketing workflows.`
- Link: `/agents`
- Background direction: pale green gradient

### Card 2
- Title: `Content Pipelines`
- Image: `/images/platform-agents.avif`
- Description: `A structured workflow system that enables repeatability and scale.`
- Link: `/content-pipelines`
- Background direction: pale coral gradient

### Card 3
- Title: `Jasper IQ`
- Image: `/images/platform-bv.avif`
- Description: `Governed marketing decision surface embedding context, rules, and brand logic.`
- Link: `/jasper-iq`
- Background direction: pale blue gradient

## Assets
- `/images/platform-canvas.avif`
- `/images/platform-agents.avif`
- `/images/platform-bv.avif`
- `ArrowRightIcon` from `src/components/icons.tsx`

## Responsive Behavior
- **Desktop (1440px):**
  - heading stays on one line
  - cards render in 3 columns with equal widths
- **Mobile (390px):**
  - heading wraps
  - CTA remains centered
  - cards stack with generous vertical gaps
