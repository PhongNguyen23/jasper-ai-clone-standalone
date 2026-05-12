# HeroSection Specification

## Overview
- **Target file:** `src/components/HeroSection.tsx`
- **Supporting files:** `src/components/HeroRiveCanvas.tsx`
- **Desktop screenshot:** `docs/design-references/jasper-hero-desktop.png`
- **Mobile screenshot:** `docs/design-references/jasper-hero-mobile.png`
- **Interaction model:** static content + hover-driven CTA states + time-driven Rive canvas

## Scope
This component covers the visible above-the-fold Jasper homepage hero:
- the top navigation/header in its initial state
- the research announcement banner
- the hero headline, body copy, and CTA row
- the hero visual region rendered from the live `.riv` asset

Mega-dropdown behavior, modal logic, and the trust marquee below the fold are out of scope for this component.

## DOM Structure
- `section.hero_main_wrap`
  - top navigation row, visually 80px tall
  - light neutral hero background
  - centered hero content container
    - announcement / eyebrow bar
    - centered content stack
      - H1
      - body copy
      - CTA button row
  - full-width hero visual region
    - Rive canvas using `home_hero` on desktop and `home_hero_mobile` on mobile

## Computed Styles (exact values from getComputedStyle)

### Hero section
- width: `1440px`
- height: `965.609px`
- position: `relative`
- color: `rgb(0, 6, 61)`
- font-family: `"ABC ROM", Arial, sans-serif`
- background-color: transparent on the section itself
- visible background layer: `rgb(242, 242, 243)`

### Desktop container
- selector: `.hero_main_contain.u-container`
- width: `1360px`
- max-width: `1360px`
- margin: `0px 40px`
- position: `relative`
- height: `365.609px`

### Mobile container
- width: `358px`
- margin: `0px 16px`
- padding-top: `16px`
- height: `324px`

### Announcement bar
- selector: `.hero_main_eyebrow`
- desktop:
  - width: `464.906px`
  - height: `34.641px`
  - display: `flex`
  - align-items: `center`
  - gap: `8px`
  - padding: `4px`
  - background: `rgb(255, 255, 255)`
- mobile:
  - width: `358px`
  - height: `43.438px`
  - display: `flex`
  - align-items: `center`
  - gap: `8px`
  - padding: `8px 4px`

### Announcement tag
- selector: `.hero_main_eyebrow_inner`
- background-color: `rgb(230, 255, 217)`
- color: `rgb(16, 58, 0)`
- padding: `8px`
- text: `New research!`

### Announcement copy
- font-family: `"ABC ROM", Arial, sans-serif`
- font-size: `14px`
- font-weight: `500`
- line-height: `16.8px`
- letter-spacing: `-0.14px`
- color: `rgb(0, 6, 61)`
- text: `The State of AI in Marketing 2026. Download now`

### H1
- selector: `.g_heading.u-text-style-display`
- desktop:
  - width: `1360px`
  - height: `160px`
  - font-family: `Feature, Georgia, sans-serif`
  - font-size: `80px`
  - font-weight: `450`
  - line-height: `80px`
  - letter-spacing: `-2.4px`
  - color: `rgb(0, 6, 61)`
  - display: `flex`
  - justify-content: `center`
  - align-items: `center`
  - text-align: `center`
- mobile:
  - width: `358px`
  - height: `80px`
  - font-size: `40px`
  - line-height: `40px`
  - letter-spacing: `-1.2px`

### Body copy
- desktop:
  - width: `577.797px`
  - height: `35.281px`
  - font-size: `18px`
  - font-weight: `450`
  - line-height: `21.6px`
  - letter-spacing: `-0.18px`
  - text-align: `center`
  - color: `rgb(0, 6, 61)`
- mobile:
  - width: `358px`
  - height: `56.875px`
  - same type styles as desktop

### Content stack
- selector: `.g_content...u-flex-vertical-nowrap`
- desktop:
  - width: `1360px`
  - height: `290.969px`
  - display: `flex`
  - flex-direction: `column`
  - align-items: `center`
  - justify-content: `center`
  - gap: `24px`
- mobile:
  - width: `358px`
  - same alignment model

### CTA row
- selector: `.u-btn-group.u-mt-0`
- width: `316.812px`
- height: `47.688px`
- display: `flex`
- justify-content: `center`
- align-items: `center`
- gap: `12px`

### CTA button shell
- selector: `.btn_main_wrap`
- shared:
  - display: `flex`
  - justify-content: `center`
  - align-items: `center`
  - padding: `16px 20px`
  - height: `47.688px`
  - border-radius: `0px`
  - font-family: `"ABC ROM", Arial, sans-serif`
  - font-size: `16px`
  - line-height: `16px`
  - font-weight: `450`
- primary outline button:
  - width: `164.063px`
  - border: `1px solid rgb(0, 6, 61)`
  - background: transparent
  - color: `rgb(0, 6, 61)`
- secondary filled button:
  - width: `140.75px`
  - border: `1px solid rgb(250, 64, 40)`
  - background: `rgb(250, 64, 40)`
  - color: `rgb(255, 255, 255)`

### Hero visual region
- selector: `.hero_main_rive_wrap`
- desktop:
  - margin-top: `40px`
  - width: `1440px`
  - height: `420px`
- mobile:
  - margin-top: `32px`
  - width: `390px`
  - height: `218.32px`

### Rive canvas
- selector: `#rive-hero`
- desktop: `1440px x 420px`
- mobile: `390px x 218.32px`

## States & Behaviors

### CTA hover states
- **Trigger:** pointer hover over `.btn_main_wrap`
- **Primary outline button**
  - before:
    - background: `rgba(0, 0, 0, 0)`
    - border: `1px solid rgb(0, 6, 61)`
    - color: `rgb(0, 6, 61)`
  - after:
    - background: `rgb(0, 6, 61)`
    - border: `1px solid rgb(0, 6, 61)`
    - color: `rgb(255, 255, 255)`
  - transition: `border-color, color, background-color`
- **Secondary filled button**
  - before:
    - background: `rgb(250, 64, 40)`
    - border: `1px solid rgb(250, 64, 40)`
    - color: `rgb(255, 255, 255)`
  - after:
    - background: `rgb(128, 26, 16)`
    - border: `1px solid rgb(128, 26, 16)`
    - color: `rgb(255, 253, 252)`
  - transition: `border-color, color, background-color`

### Rive animation
- **Trigger:** component mount + viewport width check
- **Desktop state:** uses artboard/state machine `home_hero`
- **Mobile state:** uses artboard/state machine `home_hero_mobile`
- **Source asset:** `https://assets.itsoffbrand.io/jasper/rive/home_hero.riv`
- **Observed live behavior:** live site pauses/resumes rendering with `IntersectionObserver`; for clone quality, loading the correct artboard and autoplaying is sufficient

### Header responsive state
- **Desktop (1440px):**
  - full menu links visible: `Platform`, `Solutions`, `Resources`, `Company`, `Pricing`
  - utility links visible: `Log In`, `Free Trial`
  - primary nav CTA visible: `Get A Demo`
- **Mobile (390px):**
  - top bar height: `80px`
  - menu collapses to `Log In` plus hamburger icon

## Assets
- Desktop screenshot: `docs/design-references/jasper-hero-desktop.png`
- Mobile screenshot: `docs/design-references/jasper-hero-mobile.png`
- Rive source to localize: `public/rive/home_hero.riv`
- Logo/icon source:
  - Jasper wordmark can be reused from `src/components/icons.tsx`
  - small arrow and hamburger can be implemented inline if needed

## Text Content (verbatim)
- `New research!`
- `The State of AI in Marketing 2026. Download now`
- `New report`
- `Put AI agents to work for marketing`
- `Orchestrate intelligent agents to run end-to-end marketing workflows—delivering speed, control, and measurable impact.`
- `Start Free Trial`
- `Get A Demo`
- Header desktop: `Platform`, `Solutions`, `Resources`, `Company`, `Pricing`, `Log In`, `Free Trial`, `Get A Demo`
- Header mobile: `Log In`

## Responsive Behavior
- **Desktop (1440px):**
  - content container is centered with `40px` side margins
  - H1 is two lines at `80px`
  - CTA row is horizontal
  - visual region is `420px` tall and spans the full section width
- **Tablet (~768px):**
  - infer a stepped interpolation between desktop and mobile values
  - CTA row remains horizontal
  - H1 scales down fluidly
- **Mobile (390px):**
  - side margins reduce to `16px`
  - title drops to `40px`
  - body text spans full width
  - top bar switches to compact layout with hamburger
  - visual uses mobile artboard and `218.32px` height
- **Breakpoint:** live site switches mobile artboard below `992px`
