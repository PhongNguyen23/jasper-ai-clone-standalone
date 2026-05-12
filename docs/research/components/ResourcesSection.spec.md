# ResourcesSection Specification

## Overview
- **Target file:** `src/components/ResourcesSection.tsx`
- **Interaction model:** static card grid with hover effects
- **Background:** Dark navy (#00063d)

## DOM Structure
```
section.resources_section (bg #00063d, section-large padding)
  resources_contain (max-width container)
    resources_header (flex row: left=heading+subtext, right=cta)
      h2: "Your AI success starts here"
      cta: "Explore All Resources →"
    resources_grid (grid: 3 cols desktop, 2 tablet, 1 mobile, gap: 1.5rem)
      resource_card × 6
```

## Computed Styles

### Section
- background-color: #00063d
- padding-top: clamp(7rem → 11.25rem)
- padding-bottom: clamp(7rem → 11.25rem)

### resources_header
- display: flex
- flex-direction: row
- justify-content: space-between
- align-items: flex-end
- margin-bottom: 3rem

### h2
- font-family: Feature, Georgia, serif
- font-size: 2.375rem
- font-weight: 450
- line-height: 1.1
- letter-spacing: -0.02em
- color: white

### CTA link
- font-size: 0.875rem
- font-weight: 500
- color: rgba(255,255,255,0.7)
- border-bottom: 0.0625rem solid rgba(255,255,255,0.4)
- display: inline-flex
- align-items: center
- gap: 0.5rem
- white-space: nowrap
- hover: color white, border-color white

### resources_grid
- display: grid
- grid-template-columns: repeat(3, 1fr)
- gap: 1.5rem

### resource_card
- border: 0.0625rem solid rgba(255,255,255,0.12)
- border-radius: 1rem
- overflow: hidden
- background: rgba(255,255,255,0.04)
- cursor: pointer
- transition: background 0.2s ease, border-color 0.2s ease
- hover: background rgba(255,255,255,0.08), border-color rgba(255,255,255,0.25)

### card image area
- aspect-ratio: 16/9
- overflow: hidden
- background: #0011a7 (blue-700)

### card image
- width: 100%
- height: 100%
- object-fit: cover
- transition: transform 0.3s ease
- hover (card): transform scale(1.05)

### card body
- padding: 1.25rem
- display: flex
- flex-direction: column
- gap: 0.5rem

### card heading
- font-family: Feature, Georgia, serif
- font-size: 1.25rem (h5)
- font-weight: 450
- color: white
- line-height: 1.2

### card description
- font-size: 0.875rem
- line-height: 1.4
- color: rgba(255,255,255,0.6)

## Cards Content

### Card 1: The Jasper Blog
- Image: `/images/resources-blog.avif`
- Heading: "The Jasper Blog"
- Description: "Stories, insights, and best practices for AI powered marketing."
- Link: /blog

### Card 2: Jasper Foundations
- Image: `/images/resources-foundations.avif`
- Heading: "Watch Jasper Foundations"
- Description: "The foundational knowledge and skills to leverage Jasper for any type of marketing project."
- Link: /jasper-foundations

### Card 3: Customer Stories
- Image: `/images/resources-stories.avif`
- Heading: "Customer Stories"
- Description: "How businesses like yours are leveraging Jasper to drive growth and success."
- Link: /case-studies

### Card 4: Get Support
- Image: `/images/resources-support.avif`
- Heading: "Get in touch"
- Description: "Get in touch about your account, partnerships, press, careers, and more."
- Link: /contact-support

### Card 5: Community
- Image: `/images/resources-community.avif`
- Heading: "Connect with community"
- Description: "Self-paced guides, courses, events, and resources, plus channels to connect with fellow marketers."
- Link: /community

### Card 6: Knowledge Center
- Image: `/images/resources-knowledge.avif`
- Heading: "Search Knowledge Center"
- Description: "Learn how to use generative AI for your specific marketing role and use case."
- Link: /help

## Section Header Content
- H2: "Your AI success starts here"
- CTA: "Explore All Resources" → /resources

## Assets
- All resource images: `/images/resources-*.avif`
- `ArrowRightIcon` from icons.tsx

## Responsive Behavior
- **Desktop (≥1024px):** 3-column grid
- **Tablet (768-1023px):** 2-column grid
- **Mobile (<768px):** 1-column stack
- **Breakpoint:** 768px, 1024px
