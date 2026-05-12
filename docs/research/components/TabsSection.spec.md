# TabsSection Specification

## Overview
- **Target file:** `src/components/TabsSection.tsx`
- **Screenshot:** `docs/design-references/jasper-tabs-live.png`
- **Interaction model:** click-driven tabs with autoplay rotation and animated progress line
- **Desktop composition:** one large 2-column canvas, not a simple header-above / tabs-below block

## DOM Structure
```text
section.tabs_wrap
  section-space (top)
  .tabs_contain.u-container
    .tabs_layout (2 cols, 640px / 640px, gap 80px at 1440 viewport)
      .tabs_bg (full-width background line system)
      .tabs_header (left column only)
        h3 large serif heading
        body paragraph, max width ~514px
      .tabs_content.u-column-full (empty spacer in source)
      .tabs_content.u-column-full
        .tabs_item × 5
          .tabs_visual_item (moved into shared right-side visual wrap by script)
          .tabs_item_inner
            .tabs_item_title
              heading
            .tabs_item_details
              paragraph
              CTA
              spacing block
          .tabs_item_progress_wrap
            .tabs_item_progress_line
      .tabs_visual_wrap.is-tabs
        .tabs_visual_wrap_inner (shared stack of visual states)
```

## Computed Styles (desktop 1440px)

### Section
- width: `1440px`
- background: transparent / white page background
- inner container: `1360px` wide, x `40px`

### Layout
- display: `grid`
- grid-template-columns: `640px 640px`
- gap: `80px`
- total visible content height: `761.617px`

### Header Block
- heading font-family: `Feature, Georgia, sans-serif`
- heading font-size: `54px`
- heading line-height: `56.7px`
- heading font-weight: `450`
- heading width: `640px`
- paragraph font-family: `"ABC ROM", Arial, sans-serif`
- paragraph font-size: `16px`
- paragraph line-height: `22.4px`
- paragraph max-width: `513.6px`
- paragraph color: `rgb(0, 6, 61)`

### Shared Visual Column
- visual item rect: `538.586px × 617.875px`
- positioned in right column, starting near the top of the section canvas
- visual items are stacked absolutely and faded in/out
- default desktop inactive state: `opacity: 0`

### Tab Rows
- count: `5`
- row width: `1360px`
- inactive row height: `41px`
- active row height: `172.359px`
- row border-bottom: `1px solid rgb(255, 179, 163)` for flame state
- inactive background: transparent
- active background (first state): `rgb(255, 247, 245)`
- active padding: `12px 0 0 12px`
- inactive padding: `0`
- row titles use `Feature, Georgia, sans-serif`
- row title font-size: `24px`
- row title line-height: `26.4px`
- row title color: `rgb(0, 6, 61)`

### Active Content Block
- content width: `672px`
- body font-size: `16px`
- body line-height: `22.4px`
- body max width: `50ch`
- body margin-bottom: `16px`
- CTA visible label uses small secondary-link styling with arrow icon
- CTA color changes with the active variant

### Progress Line
- sits at the bottom of each row
- animates via transform / scale from `0` to `1`
- resets on tab switch
- accent color follows active variant

## States & Behaviors

### Default Desktop State
- first item is active on initial render
- first visual (`Home - Canvas (Plain).avif`) is visible
- first row expands; other rows collapse to title-only lines

### Click Switching
- click on any row to activate that row
- outgoing row collapses its details to `height: 0`
- outgoing visual fades out
- incoming row expands details from `height: 0` to `height: auto`
- incoming visual fades in

### Autoplay
- wrapper includes `data-tabs-autoplay="true"`
- source script runs progress bar tween and advances active state automatically
- progress indicator is tied to the active row only
- Implementation note for clone: autoplay should reset after manual click and should not feel rushed

### Variant Styling
- each row has a variant token in source: `flame`, `blue`, `pink`, `green`, `yellow`
- active background, border, progress line, and CTA color shift with the active variant
- flame example:
  - background: `rgb(255, 247, 245)`
  - border: `rgb(255, 179, 163)`
  - CTA text: `rgb(250, 64, 40)`

### Mobile Behavior
- under `480px`, visuals become relative block elements instead of absolutely stacked
- desktop-only collapse rule is removed
- each tab behaves more like an accordion with its own inline visual

## Per-State Content

### State 1
- Title: `Automate every step of the content lifecycle`
- Body: `With Content Pipelines, Jasper connects your data, strategy, and creative process into an automated system that delivers on-brand assets — from idea to publication — without the busywork.`
- CTA: `Explore Content Pipelines`
- Href: `/content-pipelines`
- Visual: `public/images/platform-canvas.avif`

### State 2
- Title: `Scale campaigns and performance`
- Body: `From SEO and personalization to global campaigns and ecommerce, Jasper helps teams launch more — and better — content, faster. Build once, deploy everywhere, and measure impact in real time.`
- CTA: `Explore Agents`
- Href: `/agents`
- Visual: `public/images/platform-agents.avif`

### State 3
- Title: `Keep your brand voice consistent, everywhere`
- Body: `Jasper’s IQ layer brings your brand guidelines, tone, and messaging into every asset, ensuring authenticity and alignment — no matter who’s creating.`
- CTA: `Explore Jasper IQ`
- Href: `/jasper-iq`
- Visual: `public/images/platform-bv.avif`

### State 4
- Title: `Empower every marketer with automation`
- Body: `With intuitive tools like Studio and Grid, anyone can design and run automations that scale content creation. No technical setup. No prompt engineering. Just faster marketing that works.`
- CTA: `Explore Jasper Grid`
- Href: `/grid`
- Visual: `public/images/platform-grid.avif`

### State 5
- Title: `Built for scale, backed by experts`
- Body: `Jasper’s Customer Success team and community of Content Engineers help you design smarter workflows, optimize your pipelines, and scale transformation across your org. You’re not just adopting AI — you’re building a better way to work.`
- CTA: `Explore Customer Success`
- Href: `/customer-success`
- Visual: `public/images/platform-cs.avif`

## Assets
- `public/images/platform-canvas.avif`
- `public/images/platform-agents.avif`
- `public/images/platform-bv.avif`
- `public/images/platform-grid.avif`
- `public/images/platform-cs.avif`
- `ArrowRightLargeIcon` is the closest extracted icon match to the live CTA arrow

## Text Content (verbatim)
- Heading: `Why modern marketing teams choose Jasper`
- Intro: `Give your team the tools to move faster, stay on brand, and scale content across every channel and market.`
- State copy: see Per-State Content

## Responsive Behavior
- **Desktop (1440px):** asymmetric 2-column composition with shared right-side visual stack and rows spanning full width
- **Tablet (~768px):** should preserve hierarchy but can reduce column gap and visual width
- **Mobile (<480px in source CSS):** rows become accordion-like; visuals are no longer absolutely stacked
- **Breakpoint:** `480px` is the key behavioral breakpoint visible in the live source
