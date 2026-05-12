# Jasper.ai Behavior Bible

## Global Behaviors

### Smooth Scroll (Lenis)
- **Library**: Lenis v1.3.4
- **CSS**: `https://unpkg.com/lenis@1.3.4/dist/lenis.css`
- **Effect**: Smooth, eased scrolling replaces native browser scroll
- **Implementation**: Install `lenis` npm package, initialize in layout

### Text Split Animations
- **Trigger**: IntersectionObserver / GSAP ScrollTrigger
- **Elements**: Any element with `text-anim` and `split-text` attributes
- **Effect**: Words/lines fade up individually with stagger
- **Implementation**: CSS animation classes with `opacity: 0` → `opacity: 1` + `translateY` on scroll entry

### General Scroll-Reveal
- `[data-start]` elements: `visibility: visible !important; opacity: 1 !important;` after load
- Elements animate in when entering viewport

---

## Navigation (`.nav_wrap`)

### Scroll Behavior
- **Trigger**: Scroll past ~50-80px
- **State A (top)**: Transparent/light background, no border
- **State B (scrolled)**: White background, border-bottom, slight shadow
- **Transition**: `transition: background-color 0.3s ease, border 0.3s ease`

### Dropdown (Desktop)
- **Trigger**: `mouseenter` on nav menu link
- **State**: Dropdown overlay fades in via GSAP (autoAlpha: 0 → 1)
- **Close**: `mouseleave` on dropdown wrap
- **Animation**: GSAP fade + slight slide

### Color Bars on Nav Link
- `nav_menu_link_color` bars animate sequentially on hover
- nth-child(1): opacity transition, delay 0s
- nth-child(2): opacity transition, delay 0.15s
- nth-child(3): opacity transition, delay 0.3s

### Mobile Nav
- Hamburger button (`.nav_cta_mobile_btn`)
- Scroll is locked (`body.overflow: hidden`) when mobile nav is open

---

## Hero Section

### Rive Animation
- Canvas element: `<canvas id="rive-hero">`
- Library: `@rive-app/canvas@2.35.2`
- **Cannot replicate exactly**: Use a dark gradient + decorative elements as fallback

### Entry Animation
- H1 and subtext: fade-up on page load (GSAP, not scroll-triggered)

---

## Marquee (Trust Bar)

### CSS Marquee
- `data-css-marquee="true"` / `data-css-marquee-list`
- **Implementation**: CSS `animation: marquee-scroll linear infinite`
- **Direction**: Left scroll, continuous loop
- **Speed**: ~30-40s per loop
- **Hover pause**: likely `animation-play-state: paused` on hover

---

## Platform Cards (`.g_card`)

### Image Hover Effect
- **Trigger**: `hover` on `.g_card`
- **State A**: `transform: rotate(0deg) scale(1)`
- **State B**: `transform: scale(1.05) rotate(var(--rotation))`
- **Transition**: `all 50ms ease`
- **Per-card rotations** (nth-child):
  - 1st: 1.8deg
  - 2nd: -3.2deg
  - 3rd: 2.9deg
  - 4th: -1.4deg
  - 5th: 3.5deg
  - 6th: -2.5deg

---

## Tabs Section (`.tabs_wrap`)

### Interaction Model: AUTO-CYCLING with CLICK override
- **Default**: Tabs auto-cycle with a progress bar animation
- **Click**: User can click a tab to jump to it
- **Desktop behavior**: `tabs_item_details` height is 0 on `min-width: 480px` (content hidden in sidebar)
- **Visual item**: `tabs_visual_item` opacity: 0 by default → 1 for active
- **Progress bar**: `data-tabs="item-progress"` fills over time (auto-advance timer)
- **Transition**: opacity fade on visual items

### States
1. "Automate every step" — Content Pipelines image
2. "Scale campaigns and performance" — Agents image
3. "Keep your brand voice consistent" — Jasper IQ / BV image
4. "Empower every marketer" — Grid Illo image

---

## Solutions Section (`.solutions_wrap`)

### Interaction Model: CLICK-DRIVEN tabs
- **Trigger**: Click on role pill/button
- **Effect**: Changes visible person photo + role content + cards
- **Custom cursor**: Each role has a custom cursor image
- **Transition**: Likely opacity or slide

### Role Data
- Performance Marketers → performance-person.webp + performance-cursor.webp
- Product Marketers → product-person.webp + product-cursor.webp
- Brand Marketers → brand-person.webp + brand-cursor.webp
- Content Marketers → content-person.webp + content-cursor.webp
- PR & Comms → digital-person.webp + pr-coms-cursor.webp
- Field Marketers → field-marketer.webp + field-cursor.webp

---

## Customer Stories Slider

### Interaction Model: CLICK-DRIVEN slider
- `data-slider="wrapper|list|button-next|button-prev"`
- Horizontal scrolling slider
- Prev/next arrow buttons
- Auto-scroll may be enabled

---

## Story Cards (`.stories_card_main_wrap`)

### Icon Scale on Hover
- **Trigger**: hover on `.stories_card_main_wrap`
- **Effect**: `.stories_main_card_icon` scales to 1.8
- **Transition**: CSS transition (not specified, likely 0.2–0.3s ease)

---

## Footer

### Static — no interactive behaviors beyond link hover states

---

## Responsive Behavior Notes

### Navigation
- Desktop (992px+): Horizontal nav with mega-dropdowns on hover
- Mobile (<992px): Hamburger button, full-screen overlay navigation

### Platform Cards
- Desktop: 3-column grid
- Tablet: 2-column
- Mobile: 1-column stack

### Tabs Section
- Mobile: Tab items expand inline (not side-by-side)
- Desktop: Side-by-side layout with image panel

### Solutions Section
- Desktop: Left role pills + right person photo + bottom cards
- Mobile: Stacked layout

### Hero
- Mobile: Smaller typography, adjusted spacing
- Rive animation may be hidden/simplified on mobile
