# SolutionsSection Specification

## Overview
- **Target file:** `src/components/SolutionsSection.tsx`
- **Screenshot:** `docs/design-references/jasper-solutions-section-desktop.png`
- **Interaction model:** `click-driven`
- **Background:** `#ffffff`

## DOM Structure
`section.solutions_wrap`

- Centered header block with mono eyebrow tag, large serif heading, and a narrow intro paragraph.
- Wrapped row of 6 clickable role pills.
- Large visual stage underneath with:
  - one active collage panel at a time,
  - 6 floating cursor-badge images positioned around the stage,
  - a top information card,
  - a central portrait image,
  - a lower-left “popular use case” card.

## Computed Styles

### Section
- background-color: `#ffffff`
- color: `#00063d`
- desktop width: `1440px`
- mobile width: `390px`

### Eyebrow
- text: `Solutions for every marketer`
- font-family: `"ABC ROM Mono", "Courier New", monospace`
- font-size: `12px`
- line-height: `12px`
- font-weight: `450`
- letter-spacing: `0.96px`
- text-transform: `none` in computed CSS, but visually mono uppercase-style label
- color: `#00063d`
- background-color: `#dfffd4`
- padding: visually a slim highlighted strip around the text

### Heading
- text: `Marketing runs on content. Jasper automates how it’s made.`
- font-family: `Feature, Georgia, sans-serif`
- font-size: `80px`
- line-height: `80px`
- letter-spacing: `-2.4px`
- color: `#00063d`
- centered with max visual width around `1360px`

### Intro
- text: `From SEO to personalization, localization to campaign creation, Jasper provides the building blocks for every marketer to create, automate, and scale with confidence.`
- font-family: `"ABC ROM", Arial, sans-serif`
- font-size: `16px`
- line-height: `22.4px`
- letter-spacing: `-0.16px`
- color: `#00063d`
- max-width: `513.6px`

### Pill Row
- display: flex
- flex-wrap: wrap
- gap: approximately `8px`
- justify-content: center
- margin-top: `24px`
- margin-bottom: `48px`

### Pill Button
- font-family: `"ABC ROM", Arial, sans-serif`
- font-size: `16px`
- line-height: `22.4px`
- font-weight: `450`
- letter-spacing: `-0.16px`
- padding: `8px`
- border-radius: `4px`
- transition: `all`

### Visual Stage
- width: `901.328px` desktop
- height: `472.641px` desktop
- margin-top: `48px`
- position: `relative`
- children are layered with absolute positioning

### Active Top Card
- position: `absolute`
- width: approximately `330px`
- centered near the top of the collage
- background colors vary by active role, using a pale tint version of the role accent
- contains:
  - a serif/strong headline sentence,
  - mono CTA link row with arrow,
  - bottom divider line.

### Portrait Image
- uses local `person-*.webp`
- width around `949px` in the live desktop stage
- anchored low in the collage with object-fit cover semantics

### Lower Use-Case Card
- position: `absolute`
- desktop rect for default state: top `301.562px`, left `99.1406px`, width `320px`, height `159.078px`
- background-color: `#f9f9f9`
- padding: `12px`
- gap: `24px`
- contains:
  - small icon,
  - `Popular` badge,
  - use-case title,
  - descriptive sentence,
  - footer tag (`Enterprise only` or `Publicly Available`)

### Floating Cursor Badges
- 6 absolute-positioned decorative badges using `cursor-*.webp`
- inactive badges visually scale to `0.8`
- active badge scales to `1`
- badges sit partially outside the central stage bounds

## Per-Role Content

### Role 0: Performance Marketers
- Tab label: "Performance Marketers"
- Accent background: `#45ff00`
- Accent text: `#00063d`
- Top card headline: `Scale personalization without slowing revenue.`
- CTA: `Solutions for Performance Marketers`
- CTA href: `/solutions/by-role/performance-marketers`
- Person image: `/images/person-performance.webp`
- Cursor badge: `/images/cursor-performance.webp`
- Lower card:
  - badge: `Popular`
  - title: `Social Media Campaign`
  - body: `Amplify your brand and engage followers with a cohesive social media campaign.`
  - footer: `Enterprise only`

### Role 1: PR & Comms Marketer
- Tab label: "PR & Comms Marketer"
- Accent background: `#0095ff`
- Accent text: `#ffffff`
- Top card headline: `Move faster without losing message control.`
- CTA: `Solutions for PR & Comms Marketers`
- CTA href: `/solutions/by-role/pr-and-communications`
- Person image: `/images/person-digital.webp`
- Cursor badge: `/images/cursor-pr.webp`
- Lower card:
  - badge: `Popular`
  - title: `Press release`
  - body: `Share key company news and updates with well-crafted press release.`
  - footer: `Publicly Available`

### Role 2: Product Marketers
- Tab label: "Product Marketers"
- Accent background: `#fff133`
- Accent text: `#00063d`
- Top card headline: `Less time managing launches. More time shaping stories.`
- CTA: `Solutions for Product Marketers`
- CTA href: `/solutions/by-role/product-marketers`
- Person image: `/images/person-product.webp`
- Cursor badge: `/images/cursor-product.webp`
- Lower card:
  - badge: `Popular`
  - title: `Campaign Brief`
  - body: `Draft a comprehensive plan with goals and deliverables for a marketing campaign.`
  - footer: `Publicly Available`

### Role 3: Brand Marketers
- Tab label: "Brand Marketers"
- Accent background: `#ff80c8`
- Accent text: `#00063d`
- Top card headline: `Protect your brand while you scale it.`
- CTA: `Solutions for Brand Marketers`
- CTA href: `/solutions/by-role/brand-marketers`
- Person image: `/images/person-brand.webp`
- Cursor badge: `/images/cursor-brand.webp`
- Lower card:
  - badge: `Popular`
  - title: `Ad Campaign`
  - body: `Target audiences on Meta, Google, and more with cohesive digital ads.`
  - footer: `Publicly Available`

### Role 4: Content Marketers
- Tab label: "Content Marketers"
- Accent background: `#fa4028`
- Accent text: `#fffdfc`
- Top card headline: `Turn content operations into a growth engine.`
- CTA: `Solutions for Content Marketers`
- CTA href: `/solutions/by-role/content-marketers`
- Person image: `/images/person-content.webp`
- Cursor badge: `/images/cursor-content.webp`
- Lower card:
  - badge: `Popular`
  - title: `Blog Post`
  - body: `Write long-form content that provides value, drives traffic, and enhances SEO.`
  - footer: `Publicly Available`

### Role 5: Field Marketers
- Tab label: "Field Marketers"
- Accent background: `#7c5ac4`
- Accent text: `#ffffff`
- Top card headline: `Launch local campaigns at global speed.`
- CTA: `Solutions for Field Marketers`
- CTA href: `/solutions/by-role/field-marketers`
- Person image: `/images/person-field.webp`
- Cursor badge: `/images/cursor-field.webp`
- Lower card:
  - badge: `Popular`
  - title: `Landing Page`
  - body: `Transform site traffic into valuable leads through engaging landing pages.`
  - footer: `Publicly Available`

## Assets
- Portraits:
  - `/images/person-performance.webp`
  - `/images/person-product.webp`
  - `/images/person-brand.webp`
  - `/images/person-content.webp`
  - `/images/person-digital.webp`
  - `/images/person-field.webp`
- Cursor badges:
  - `/images/cursor-performance.webp`
  - `/images/cursor-product.webp`
  - `/images/cursor-brand.webp`
  - `/images/cursor-content.webp`
  - `/images/cursor-pr.webp`
  - `/images/cursor-field.webp`
- Icons:
  - `ArrowRightIcon`

## Responsive Behavior
- **Desktop (1440px):** large centered heading, wrapped pills in one row, wide `901px` visual stage with cursor badges floating outside the collage.
- **Mobile (390px):** heading scales down and wraps to 4 lines, pills wrap over multiple rows, visual stage shrinks to about `358px × 188px`.
- **Breakpoint:** visual layout meaningfully compresses below roughly `768px`.

## States & Behaviors

### Pill switching
- **Trigger:** click on one of the 6 role pills.
- **State A:** current role pill has active accent background and active collage is visible.
- **State B:** clicked role pill becomes active; collage headline, CTA, portrait, lower card, and active cursor emphasis change to the selected role.
- **Transition:** live site uses GSAP-driven visual entrance with fade/translate effects; acceptable clone can use CSS opacity/transform transitions for the active panel and scale transition for cursor badges.

### Cursor emphasis
- **Trigger:** active role changes.
- **State A:** inactive cursor badges use `transform: scale(0.8)`.
- **State B:** active badge uses `transform: scale(1)`.
