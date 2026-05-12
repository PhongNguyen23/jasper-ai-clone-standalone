# Navigation Specification

## Overview
- **Target file:** `src/components/Navigation.tsx`
- **Screenshot:** `docs/design-references/` (not yet taken — build from spec)
- **Interaction model:** hover-driven dropdown (desktop), click-driven (mobile), scroll-driven style change

## DOM Structure
```
nav_wrap (position: fixed, z-index: 1000, top: 0, full width, pointer-events: none)
  nav_contain (flex row, justify: space-between, align: center, height: space-9 = 5rem)
    nav_logo (Jasper wordmark SVG link → /)
    nav_menu (horizontal flex, gap: space-4 = 1.5rem)
      nav_menu_link × 5 (Platform, Solutions, Resources, Company, Pricing)
        nav_menu_text
        nav_menu_link_color (staggered opacity bars, 3 bars)
    nav_cta_wrap (flex row, gap: space-3 = 1rem)
      "Log In" button (ghost/text style)
      "Free Trial" button (secondary outline style)
      "Get A Demo" button (primary flame fill)
    nav_cta_mobile_btn (hamburger, hidden on desktop)
    nav_dropdown_wrap (absolute positioned below nav)
    nav_overlay (dark overlay when dropdown open)
```

## Computed Styles

### nav_wrap
- position: fixed
- top: 0
- left: 0
- right: 0
- z-index: 1000
- pointer-events: none (children have pointer-events: auto)
- width: 100%

### nav_contain
- display: flex
- flex-direction: row
- justify-content: space-between
- align-items: center
- height: 5rem (space-9)
- padding-left: var(--site--margin)
- padding-right: var(--site--margin)
- max-width: 1440px
- margin: 0 auto
- pointer-events: auto

### nav_wrap background (default/top of page)
- background-color: transparent
- border-bottom: none

### nav_wrap background (scrolled state)
- background-color: white
- border-bottom: 0.0625rem solid #e0e0e1

### nav_menu_link
- font-family: "ABC ROM", Arial, sans-serif
- font-weight: 450
- font-size: 1rem (text-main)
- color: #00063d
- text-decoration: none
- display: flex
- align-items: center
- gap: 0.25rem
- position: relative
- cursor: pointer
- padding: 0.5rem 0

### nav_menu_link_color bars (decorative)
- 3 absolutely positioned thin lines below the text
- Each: width ~1/3 of link, height 2px, background: flame-600 #fa4028
- opacity: 0 by default
- On hover: opacity animate with stagger (0s, 0.15s, 0.3s)
- Transition: opacity 0.1s ease

### CTA Buttons
- Log In: font-weight 450, color #00063d, no border, bg transparent, hover: underline
- Free Trial: border 0.0625rem solid #00063d, color #00063d, bg transparent, border-radius: 100vw, padding: 0.5rem 1.25rem, hover: bg #00063d, color white
- Get A Demo: bg #fa4028, color white, border-radius: 100vw, padding: 0.5rem 1.25rem, hover: bg #801a10

## States & Behaviors

### Scroll-triggered floating
- **Trigger:** window.scrollY > 50px
- **State A (top):** background: transparent, no border-bottom
- **State B (scrolled):** background: white, border-bottom: 1px solid #e0e0e1
- **Transition:** background-color 0.3s ease, border-color 0.3s ease
- **Implementation:** useEffect + scroll event listener, add class 'is-scrolled'

### Dropdown (Desktop, ≥992px)
- **Trigger:** mouseenter on nav_menu_link that has a dropdown
- Menu items with dropdowns: Platform, Solutions, Resources, Company
- **Effect:** Dropdown div fades in below the nav bar
- **Close:** mouseleave on the entire dropdown wrapper area
- **Animation:** opacity 0 → 1, translateY -8px → 0, duration 0.2s ease
- **Dropdowns NOT needed:** Full mega-dropdown is complex — render simplified dropdown panels

### Nav link color bar hover
- nth-child(1): opacity 1, delay 0s
- nth-child(2): opacity 1, delay 0.15s
- nth-child(3): opacity 1, delay 0.3s
- transition: opacity 0.1s ease

### Mobile Nav (< 992px)
- Show hamburger button, hide desktop nav links + CTA buttons
- Hamburger: 3 horizontal lines
- Click: full-screen overlay slides in from right or top
- Inside: all nav links stacked vertically
- Scroll lock: body overflow hidden when open

## Assets
- Jasper logo: use `JasperLogo` component from `src/components/icons.tsx`
- Arrow right icon for CTAs: `ArrowRightIcon` from icons.tsx
- Chevron down for dropdown items: `ChevronDownIcon` from icons.tsx

## Text Content
Nav links: Platform, Solutions, Resources, Company, Pricing
CTA: Log In | Free Trial | Get A Demo

## Responsive Behavior
- **Desktop (≥992px):** Full horizontal nav with text links + dropdown on hover + 3 CTA buttons
- **Mobile (<992px):** Logo + hamburger only; clicking hamburger shows full-screen overlay nav
- **Breakpoint:** 992px

## Notes
- Announcement banner (hero eyebrow) is INSIDE the hero section, NOT in the nav
- The nav uses Lenis scroll — we're implementing a simpler scroll event listener
- Do NOT implement full mega-dropdowns — implement simple dropdown panels
- The logo is SVG inline from icons.tsx, sized ~99px wide × ~36px tall
