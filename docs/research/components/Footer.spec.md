# FooterSection Specification

## Overview
- **Target file:** `src/components/FooterSection.tsx`
- **Interaction model:** Static with hover states on links

## DOM Structure

```
footer.footer_wrap
  └── div.footer_container           (max-width container, horizontal padding)
      ├── div.footer_top             (flex row: brand left + columns right)
      │   ├── div.footer_brand       (logo + social icons)
      │   │   ├── a.footer_logo_link (JasperLogo SVG)
      │   │   └── div.footer_socials (5 social icon links)
      │   └── div.footer_columns     (grid of link columns)
      │       └── div.footer_col × 5
      │           ├── p.footer_col_heading
      │           └── ul > li > a × N
      └── div.footer_bottom          (copyright + legal links)
          ├── p.footer_copyright
          └── ul.footer_legal_links > li > a × 3
```

## Computed Styles

### footer (outer wrapper)
- backgroundColor: #00063d
- color: white
- position: relative
- overflow: hidden
- Two background texture layers (pseudo-elements or wrapper divs):
  - paper-texture.webp: covers full footer, low opacity, mix-blend-mode: overlay
  - footer-texture.png: positioned at bottom center

### .footer_container
- maxWidth: 1440px
- margin: 0 auto
- paddingTop: 64px
- paddingBottom: 40px
- paddingLeft: clamp(20px, 3.75vw, 60px)
- paddingRight: clamp(20px, 3.75vw, 60px)

### .footer_top
- display: flex
- flexDirection: row
- gap: 80px
- marginBottom: 64px
- alignItems: flex-start

### .footer_brand
- display: flex
- flexDirection: column
- gap: 24px
- minWidth: 160px

### .footer_logo_link (JasperLogo SVG)
- width: 100px
- color: white
- opacity: 1 (hover: 0.8)
- transition: opacity 200ms ease

### .footer_socials
- display: flex
- flexDirection: row
- gap: 16px
- alignItems: center

### .footer_social_link (each icon)
- color: white
- opacity: 0.6 (hover: 1)
- width: 20px
- height: 20px
- display: flex
- alignItems: center
- justifyContent: center
- transition: opacity 200ms ease

### .footer_columns
- display: grid
- gridTemplateColumns: repeat(5, 1fr)
- gap: 32px 24px
- flex: 1

### .footer_col_heading
- fontFamily: "ABC ROM", Arial, sans-serif
- fontSize: 12px
- fontWeight: 500
- color: rgba(255,255,255,0.5)
- textTransform: uppercase
- letterSpacing: 0.08em
- marginBottom: 12px

### .footer_col_sub_heading
- fontFamily: "ABC ROM", Arial, sans-serif
- fontSize: 11px
- fontWeight: 500
- color: rgba(255,255,255,0.35)
- textTransform: uppercase
- letterSpacing: 0.06em
- marginTop: 16px
- marginBottom: 8px

### .footer_link (anchor tags)
- fontFamily: "ABC ROM", Arial, sans-serif
- fontSize: 14px
- fontWeight: 450
- color: rgba(255,255,255,0.7)
- textDecoration: none
- lineHeight: 1.6
- display: block
- paddingTop: 3px
- paddingBottom: 3px
- transition: color 150ms ease
- hover: color: white

### .footer_bottom
- display: flex
- flexDirection: row
- justifyContent: space-between
- alignItems: center
- paddingTop: 32px
- borderTop: 1px solid rgba(255,255,255,0.1)

### .footer_copyright
- fontFamily: "ABC ROM", Arial, sans-serif
- fontSize: 12px
- fontWeight: 450
- color: rgba(255,255,255,0.4)

### .footer_legal_links
- display: flex
- flexDirection: row
- gap: 24px
- listStyle: none
- padding: 0
- margin: 0

### .footer_legal_link
- fontFamily: "ABC ROM", Arial, sans-serif
- fontSize: 12px
- fontWeight: 450
- color: rgba(255,255,255,0.4)
- textDecoration: none
- hover: color: rgba(255,255,255,0.8)
- transition: color 150ms ease

## Text Content (verbatim from jasper.ai)

### Column 1: Platform
Heading: "Platform"
Links: Agents, Optimization, Personalization, Content Pipelines, AI Studio, Jasper Grid, Canvas, Jasper IQ, Brand Voice

### Column 2: Solutions
Heading: "Solutions"
Sub-heading: "By Use Case"
Links: SEO, Personalization, Campaigns, Lifecycle Marketing
Sub-heading: "By Role"
Links: Performance Marketers, Product Marketers, Brand Marketers, Content Marketers, Field Marketers, PR & Comms
Sub-heading: "By Industry"
Links: Enterprise, Agency, Media & Publishing

### Column 3: Resources
Heading: "Resources"
Sub-heading: "Discover"
Links: Blog, Customer Stories, Events, Jasper Academy, Become a Partner
Sub-heading: "Learn"
Links: Courses, Community, Foundations
Sub-heading: "Get Support"
Links: Knowledge Center, Contact Support

### Column 4: Company
Heading: "Company"
Links: About, Newsroom, Careers, Legal, Logos, Browser Extensions, Integrations, Trust Foundation

### Column 5: Quick Links
Heading: "Quick Links"
Links: Pricing, Enterprise, Get A Demo, Log In

### Social icons (left to right): Twitter/X, LinkedIn, Facebook, Instagram, YouTube

### Bottom bar
Copyright: "© 2026 Jasper AI, INC."
Legal links: Privacy Policy | Terms of Service | Legal Center

## Assets
- Background texture 1: `/images/paper-texture.webp` — full coverage, blended over dark bg
- Background texture 2: `/images/footer-texture.png` — decorative, positioned bottom center

## Responsive Behavior
- **Desktop (1280px+):** brand col on left, 5-column link grid on right, flex row
- **Tablet (768px):** brand above links, 3-column link grid
- **Mobile (390px):** single column stack, 2-column link grid
- **Breakpoints:** md = 768px, lg = 1024px
