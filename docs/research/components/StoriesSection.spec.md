# StoriesSection Specification

## Overview
- **Target file:** `src/components/StoriesSection.tsx`
- **Interaction model:** static mosaic grid, no carousel controls
- **Source:** `https://www.jasper.ai/`
- **Section class on live site:** `stories_main_wrap`

## Structure
```text
section.stories-section
  .jasper-container
    .stories-header
      eyebrow: "Customer Stories"
      h2: "Proven strategies, real results"
      CTA button link: "Explore Customer Stories"
    .stories-grid
      9 cards in this order:
        1. Cushman & Wakefield stat card
        2. Opella supporting stat card
        3. Peter So testimonial card (large, spans 2 columns)
        4. Elaina Shekhter testimonial card (large, spans 2 columns)
        5. Anthropologie stat card
        6. Adidas stat card with external webinar link label
        7. Avery Dennison stat card
        8. Ulta Beauty stat card
        9. Bryan Olshock testimonial card (large, spans 2 columns)
```

## Live Measurements

### Desktop (1440px viewport)
- Section height: `1342px`
- Header width: `715px`
- Header gap: `16px`
- Heading font: `Feature, Georgia, sans-serif`
- Heading size: `80px`
- Heading line-height: `80px`
- Heading letter-spacing: `-2.4px`
- Grid width: `1360px`
- Grid gap: `16px`
- Grid columns: `328px 328px 328px 328px`

### Mobile (390px viewport)
- Section height: `3543px`
- Heading size: `40px`
- Heading line-height: `40px`
- Heading letter-spacing: `-1.2px`
- Grid width: `358px`
- Grid columns: `repeat(1, minmax(0px, 1fr))`
- Grid gap: `16px`

## Card Inventory

### 1. Cushman & Wakefield
- Type: linked stat card
- Background: `rgb(230, 255, 217)`
- Text color: `rgb(16, 58, 0)`
- Size desktop: `328x267`
- Link: `/case-studies/cushman-wakefield`
- Copy:
  - `10,000+`
  - `hours saved annually`
- Logo asset: `story-cushman.svg`

### 2. Opella
- Type: supporting stat card
- Background: `rgb(206, 235, 255)`
- Text color: `rgb(0, 6, 61)`
- Size desktop: `328x267`
- Copy:
  - `Compliant, high-quality, and localized marketing content at scale`
- Logo asset: `story-opella.svg`

### 3. Peter So / PGIM
- Type: testimonial card
- Background: `rgb(249, 249, 249)`
- Text color: `rgb(0, 6, 61)`
- Size desktop: `672x267`
- Grid span: 2 columns
- Person: `Peter So`
- Title: `VP of Digital Innovation`
- Quote: `Thrilled to be on Jasper’s Customer Advisory Board...`
- Assets:
  - `testimonial-peter-so.avif`
  - `story-pgim.svg`

### 4. Elaina Shekhter / EPAM
- Type: testimonial card
- Background: `rgb(249, 249, 249)`
- Text color: `rgb(0, 6, 61)`
- Size desktop: `672x308`
- Grid span: 2 columns
- Person: `Elaina Shekhter`
- Title: `Chief Marketing & Strategy Officer`
- Quote: `Our marketing teams have cracked the code...`
- Assets:
  - `testimonial-elaina.avif`
  - `story-epam.svg`

### 5. Anthropologie
- Type: stat card
- Background: `rgb(255, 230, 243)`
- Text color: `rgb(90, 0, 60)`
- Size desktop: `328x308`
- Copy:
  - `60%`
  - `of SEO now automated with Jasper`
- Logo asset: `story-anthropologie.svg`

### 6. Adidas
- Type: linked stat card
- Background: `rgb(255, 251, 183)`
- Text color: `rgb(0, 6, 61)`
- Size desktop: `328x308`
- Link label: `Adidas uses AI`
- Link: `/webinars/revolutionizing-retail-how-adidas-utilizes-ai-for-success`
- Copy:
  - `7,500`
  - `product descriptions written by Jasper in 24 hours`
- Logo asset: `story-adidas.svg`

### 7. Avery Dennison
- Type: stat card
- Background: `rgb(206, 235, 255)`
- Text color: `rgb(0, 6, 61)`
- Size desktop: `328x267`
- Copy:
  - `3x`
  - `content production`
- Logo asset: `story-avery.svg`

### 8. Ulta Beauty
- Type: stat card
- Background: `rgb(230, 255, 217)`
- Text color: `rgb(16, 58, 0)`
- Size desktop: `328x267`
- Copy:
  - `Time-to-market`
  - `Faster end-to-end campaigns`
- Logo asset: `story-ulta.svg`

### 9. Bryan Olshock / ServiceTitan
- Type: testimonial card
- Background: `rgb(249, 249, 249)`
- Text color: `rgb(0, 6, 61)`
- Size desktop: `672x267`
- Grid span: 2 columns
- Person: `Bryan Olshock`
- Title: `Chief Marketing Officer`
- Quote: `Jasper has the potential to fundamentally transform the way marketing teams operate...`
- Assets:
  - `testimonial-bryan.avif`
  - `story-servicetitan.svg`

## Responsive Behavior
- Desktop: four-column mosaic with large testimonial cards spanning two columns.
- Tablet: collapse to two columns while preserving card order.
- Mobile: single-column stack in live DOM order.
- No prev/next buttons, drag gestures, or carousel offset state.

## Implementation Notes
- Reuse local story/testimonial assets already downloaded under `public/images/`.
- Use semantic `article` wrappers so tests can assert the 9-card mosaic.
- Keep the CTA as a filled dark button centered below the heading copy.
