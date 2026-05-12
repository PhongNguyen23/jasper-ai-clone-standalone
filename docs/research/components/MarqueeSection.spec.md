# MarqueeSection Specification

## Overview
- **Target file:** `src/components/MarqueeSection.tsx`
- **Interaction model:** time-driven CSS marquee with duplicated logo list
- **Live section class:** `marquee_wrap`
- **Placement:** immediately below the hero section

## DOM Structure
```text
section.marquee_wrap
  background layer (white, absolute fill)
  container (.marquee_contain)
    headline wrapper
      serif heading: "World-class marketing teams trust Jasper"
    marquee list wrapper
      marquee list A
        22 logo items
      marquee list B (duplicate of list A for seamless loop)
```

The live site duplicates the list in JS on mount and animates both lists with a translateX loop.

## Computed Styles

### Section
- width: `1440px`
- height: `296px`
- position: `relative`
- background layer color: `rgb(255, 255, 255)`

### Container
- selector: `.marquee_contain.u-container`
- desktop:
  - width: `1360px`
  - height: `136px`
  - margin: `0px 40px`
  - positioned from `y = 1045.609px` in the page flow
- mobile:
  - width: `358px`
  - height: `162.398px`
  - margin: `0px 16px`

### Headline wrapper
- selector: `.marquee_headline`
- desktop:
  - width: `1360px`
  - height: `24px`
  - margin-bottom: `32px`
- mobile:
  - width: `358px`
  - height: `48px`
  - margin-bottom remains visually close to `32px`

### Heading text
- selector: `.marquee_headline .g_heading p`
- font-family: `Feature, Georgia, sans-serif`
- font-size: `24px`
- font-weight: `450`
- line-height: `26.4px`
- color: `rgb(0, 6, 61)`
- text-align: center
- text: `World-class marketing teams trust Jasper`

### Marquee list wrapper
- selector: `.marquee_cms_wrap`
- desktop:
  - width: `1360px`
  - height: `80px`
  - display: `flex`
  - align-items: `center`
- mobile:
  - width: `358px`
  - height: `80px`
  - display: `flex`
  - align-items: `center`

### Marquee list
- selector: `.marquee_cms_list`
- display: `flex`
- width: `5720px`
- height: `80px`
- the live site sets animation duration in JS based on width / `75px` per second

### Marquee item
- selector: `.marquee_cms_item`
- width: `160px`
- height: `80px`
- display: `flex`
- align-items: `center`
- justify-content: `flex-start`
- margin-right: `100px`
- position: `relative`

### Logo image
- selector: `.marquee_cms_img`
- width: `159.992px`
- height: `65.609px`
- position: `absolute`
- object-fit: `cover`
- object-position: `50% 50%`
- opacity: `1`
- filter: `none`

## States & Behaviors

### Auto-scroll
- **Trigger:** component mount
- **Mechanism:** duplicate the full logo list and animate both rows with `translateX(-100%)`
- **Live implementation:** JS measures `list.offsetWidth`, divides by `75px / second`, and assigns the duration dynamically
- **Clone implementation target:** CSS keyframe marquee using duplicated content and a fixed duration close to live behavior

### Visibility optimization
- **Live behavior:** `IntersectionObserver` pauses animation when the marquee is off screen
- **Clone implementation target:** optional; not required for visual parity

### Hover behavior
- No distinct hover styling on the logo row was observed as part of the live section’s visible behavior

## Assets
Logos from `public/images/logos/`:
- `wayfair.webp`
- `boeing.webp`
- `alliantgroup.webp`
- `cushman.webp`
- `cox.webp`
- `anthropologie.webp`
- `morningstar.webp`
- `harpercollins.webp`
- `prudential.webp`
- `aaa.webp`
- `bona.webp`
- `cognizant.webp`
- `hitachi.webp`
- `iheartmedia.webp`
- `kelly.webp`
- `loreal.webp`
- `mars.webp`
- `noom.webp`
- `sanofi.webp`
- `supercell.webp`
- `accenture.webp`
- `hh.webp`

## Text Content
- `World-class marketing teams trust Jasper`

## Responsive Behavior
- **Desktop (1440px):**
  - section height `296px`
  - container width `1360px`
  - heading occupies one line
  - logo rail spans a wide overflow area
- **Mobile (390px):**
  - section becomes taller due to heading wrapping
  - container width drops to `358px`
  - heading breaks to two lines
  - logo rail keeps moving horizontally with same visual language
