# Jasper.ai Page Topology

## Page Overview
- **URL**: https://www.jasper.ai/
- **Framework**: Webflow (static site)
- **Title**: "Put AI agents to work for marketing | Jasper"
- **Scroll**: Lenis smooth scroll v1.3.4
- **Animations**: GSAP + ScrollTrigger, Rive (hero canvas), text-split animations

## Fixed / Sticky Overlays
1. **Navigation** (`.nav_wrap`) — `position: fixed`, `z-index: 1000`, full width
   - White/transparent background
   - Changes on scroll (gains border/shadow)
   - Has mega-dropdown on hover

## Page Sections (Top to Bottom)

### 1. Navigation (`nav_wrap`)
- Fixed overlay, z-index 1000
- Contains: Jasper logo, nav links (Platform, Solutions, Resources, Company, Pricing), CTA buttons (Log In, Free Trial, Get A Demo)
- Mega-dropdowns on hover for Platform, Solutions, Resources, Company
- Mobile hamburger menu
- **Interaction**: hover-driven dropdown, scroll-driven style change

### 2. Hero Section (`.hero_main_wrap`)
- Full viewport height (`min-height: 100vh`)
- Dark blue background (`#00063d` / blue-800) — DARK SECTION
- **Rive animation canvas** (`#rive-hero`) — interactive/animated background
- Announcement banner: "New research! The State of AI in Marketing 2026. Download now"
- H1: "Put AI agents to work for marketing"
- Subheading: "Orchestrate intelligent agents to run end-to-end marketing workflows—delivering speed, control, and measurable impact."
- CTAs: "Start Free Trial" (primary/flame), "Get A Demo" (secondary/outline)
- Bottom: screenshot/mockup image (aspect ratio 14.4/4.2)
- **Interaction**: Static text, Rive animation in background

### 3. Marquee / Trust Bar
- Dark background (blue-800) or transitions to white
- "World-class marketing teams trust Jasper"
- Auto-scrolling logo marquee (CSS animation)
- Logos: Wayfair, Boeing, Alliant Group, Cushman & Wakefield, Cox, Anthropologie, Morningstar, HarperCollins, Prudential, AAA, Bona, Cognizant, Hitachi, iHeartMedia, Kelly Services, L'Oréal, Mars, Noom, Sanofi, Supercell, Accenture, Harris Health
- **Interaction**: CSS-driven infinite scroll animation

### 4. Platform Overview (`.platform_section` or similar)
- White/light background
- Section tag: "The Jasper Platform"
- Heading: "The execution platform for intelligent marketing"
- Body text about 100+ AI agents, content pipelines
- 3 feature cards (`.g_card`) with images:
  1. **Canvas** — image: `Home - Canvas (Plain).avif`
  2. **Agents** — image: `Home - Agents (Plain).avif`
  3. **Jasper IQ** / **BV** — image: `Home - BV (Plain).avif`
- Each card: heading, description, "Explore" CTA link
- **Interaction**: Card hover = image scale + rotate

### 5. Why Modern Marketing Teams Choose Jasper (`.tabs_wrap`)
- White background
- Section tag: "Why modern marketing teams choose Jasper"
- Subheading: "Give your team the tools to move faster, stay on brand, and scale content across every channel and market."
- Left: 4 expandable items (tab list)
- Right: Visual showcase image that changes per active tab
- **4 Tab items**:
  1. "Automate every step of the content lifecycle" — Content Pipelines image
  2. "Scale campaigns and performance" — Agents image
  3. "Keep your brand voice consistent, everywhere" — Jasper IQ image
  4. "Empower every marketer with automation" — Grid Illo image
- Each item has a progress bar animation
- **Interaction**: CLICK-DRIVEN or AUTO-CYCLING with progress bars, not scroll-driven
  - On desktop (min-width 480px): `tabs_item_details` has height 0, `tabs_visual_item` has opacity 0 (hidden by default)
  - Items expand/collapse on interaction

### 6. Customer Success (`built_for_scale` or similar)
- Dark section (blue-800 background)
- Image: `Home - CS (Plain).avif`
- Heading: "Built for scale, backed by experts"
- Body text about Customer Success team and Content Engineers
- CTA: "Explore Customer Success"
- **Interaction**: Static / scroll-reveal

### 7. Solutions for Every Marketer (`.solutions_wrap`)
- White/light background
- Section tag: "Solutions for every marketer"
- Heading: "Marketing runs on content. Jasper automates how it's made."
- Subtext: "From SEO to personalization, localization to campaign creation..."
- **6 role tabs/pills** (horizontal):
  1. Performance Marketers
  2. PR & Comms Marketer
  3. Product Marketers
  4. Brand Marketers
  5. Content Marketers
  6. Field Marketers
- Each role shows:
  - Tagline (e.g., "Scale personalization without slowing revenue.")
  - Role label (e.g., "Solutions for Performance Marketers")
  - Badge (e.g., "Performance")
  - Right column: person photo (performance-person.webp, etc.)
  - Solution cards at bottom (3 cards): name, description, availability badge
- Custom cursor images per role
- **Interaction**: CLICK-DRIVEN tab switching with custom cursor overlay

### 8. Proven Strategies / Customer Stories Slider (`.slider_main_wrap`)
- Dark or accent background
- Heading: "Proven strategies, real results"
- CTA: "Explore Customer Stories"
- **Slider with 6+ stat cards**:
  - Cushman & Wakefield: "10,000+ hours saved annually"
  - Anthropologie: "60% of SEO now automated with Jasper" — Adidas: "7,500 product descriptions in 24 hours"
  - Avery Dennison: "3x content production"
  - Various companies with testimonials
- Company logos (SVG) per card
- **Testimonial quotes** from:
  - Peter So, VP of Digital Innovation (Cushman): quote about Customer Advisory Board
  - Elaina Shekhter, CMO (EPAM): quote about agentic partner
  - Bryan Olshock, CMO: quote about transforming marketing
- **Interaction**: Horizontal slider with prev/next arrows

### 9. Enterprise / Security Section
- Light/white background
- "Enterprise-grade security, quality outputs"
- Body: "Enterprise-grade security and an LLM-agnostic architecture..."
- CTA: "Explore Trust"
- Trust SVG badge image: `trust.svg`
- **Interaction**: Static / scroll-reveal

### 10. Resources Section ("Your AI success starts here")
- Dark background (blue-800 or gradient)
- Section tag: "Your AI success starts here"
- CTA: "Explore All Resources"
- **5 resource cards**:
  1. "The Jasper Blog" — image: `Jasper Blog.avif`
  2. "Watch Jasper Foundations" — image: `Foundations.avif`
  3. "Customer Stories" — image: `Customer Stories.avif`
  4. "Get in touch" / Support — image: `Get Support.avif`
  5. "Connect with community" — image: `Community.avif`
  6. "Search Knowledge Center" — image: `Knowledge Center.avif`
- **Interaction**: Card hover effects

### 11. CTA Banner ("Ready to get started")
- Near-footer banner
- "Ready to get started with Jasper?"
- Form with demo request
- Dark background with paper texture

### 12. Footer (`.footer_wrap`)
- Dark blue background (blue-800)
- Texture overlay: `paper-texture.webp` + `footer-texture.png`
- Jasper logo (white/light color)
- **6 link columns**:
  1. Platform: Agents, Optimization, Personalization, Content Pipelines, AI Studio, Jasper Grid, Canvas, etc.
  2. Solutions: by Use Case (SEO, Personalization, Campaigns), by Role, by Industry
  3. Resources: Discover (Blog, Customer Stories, Events), Learn (Courses, Community, Foundations), Get Support
  4. Company: About, Newsroom, Careers, Legal, Logos, Browser Extensions, Integrations, Trust Foundation
  5. Become a Partner: Solutions Partner, Tech Partner
  6. Pricing / Enterprise / Get A Demo
- Social links (Twitter/X, LinkedIn, Facebook, Instagram, YouTube)
- Copyright: "2026 Jasper AI, INC."
- Legal links: Privacy Policy, Terms of Service, Legal Center
- **Interaction**: Static

## Key Observations

### Theming
- Light sections: white (#ffffff) background, blue-800 (#00063d) text
- Dark sections: blue-800 (#00063d) background, white text
- Accent: flame-600 (#fa4028) for CTAs, links

### Animations
- All sections use **scroll-triggered fade-up** animations via GSAP + IntersectionObserver
- `split-text` and `text-anim` attributes on headings → GSAP SplitText animations
- Images rotate slightly on hover + scale

### Responsive Behavior
- Desktop (1440px+): max container, mega-nav
- Tablet (768-991px): condensed nav, 2-column layouts
- Mobile (390px): hamburger nav, single column, stacked cards
