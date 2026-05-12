# Jasper.ai Design Tokens

## Colors (from CSS variables)

### Swatch Palette
```css
/* Flame (primary accent / CTA) */
--swatch--flame-100: #fffdfc
--swatch--flame-200: #fff7f5
--swatch--flame-300: #ffe8e2
--swatch--flame-400: #ffb3a3
--swatch--flame-500: #fa7560
--swatch--flame-600: #fa4028  /* PRIMARY CTA COLOR */
--swatch--flame-700: #801a10
--swatch--flame-800: #410d07

/* Blue (brand / text / dark backgrounds) */
--swatch--blue-200: #e4f4ff
--swatch--blue-300: #ceebff
--swatch--blue-400: #81cbff
--swatch--blue-500: #0095ff
--swatch--blue-600: #0043d3
--swatch--blue-700: #0011a7
--swatch--blue-800: #00063d  /* BRAND TEXT COLOR */

/* Light (backgrounds) */
--swatch--light-100: white
--swatch--light-200: #f2f2f3

/* Dark / Grays */
--swatch--dark-50: #f9f9f9
--swatch--dark-100: #f2f2f3
--swatch--dark-200: #e0e0e1
--swatch--dark-300: #cfcfd0
--swatch--dark-400: #bbbabc
--swatch--dark-500: #9b9b9b
--swatch--dark-600: #7d7d7e
--swatch--dark-700: #5e5d5f
--swatch--dark-800: #515052
--swatch--dark-900: #262627
--swatch--dark-900-faded: #1f1d1e33

/* Green */
--swatch--green-500: #96ff6f
--swatch--green-600: #45ff00

/* Yellow */
--swatch--yellow-400: #fffdd9
--swatch--yellow-700: #fff133

/* Violet */
--swatch--violet-600: #7c5ac4

/* Pink */
--swatch--pink-700: #f6c
```

### Semantic Tokens
```css
--_theme---background: white
--_theme---background-secondary: #f2f2f3
--_theme---text: #00063d  (blue-800)
--_theme---border: #00063d  (blue-800)

/* Buttons */
--_theme---button-primary--background: #fa4028  (flame-600)
--_theme---button-primary--background-hover: #801a10  (flame-700)
--_theme---button-primary--text: white
--_theme---button-secondary--background: transparent
--_theme---button-secondary--border: #00063d
--_theme---button-tertiary--background: #00063d  (blue-800)
--_theme---button-tertiary--text: white
```

## Typography

### Font Families
- **Primary (Sans)**: "ABC ROM", Arial, sans-serif
  - Font weights: 450 (regular), 500 (medium), 600+ (bold)
  - Files hosted on Webflow CDN
- **Secondary (Serif)**: Feature (FeatureHeadline variable font), Georgia, sans-serif
  - Variable weight: 100–900
  - Used for display headings
- **Mono**: "ABC ROM Mono", Arial, sans-serif

### Font Sizes (from computed clamp values)
```css
--_typography---font-size--display: clamp(2.5rem, fluid, 5rem)
--_typography---font-size--h1: clamp(2.375rem, fluid, 3.375rem)
--_typography---font-size--h2: 2.375rem  (38px)
--_typography---font-size--h3: 1.75rem   (28px)
--_typography---font-size--h4: 1.5rem    (24px)
--_typography---font-size--h5: 1.25rem   (20px)
--_typography---font-size--h6: 1rem      (16px)
--_typography---font-size--text-large: 1.125rem  (18px)
--_typography---font-size--text-main: 1rem        (16px)
--_typography---font-size--text-small: 0.875rem   (14px)
--_typography---font-size--text-tiny: 0.75rem     (12px)
```

### Font Weights
- primary-regular: 450
- primary-medium: 500
- secondary-regular: 450
- secondary-thin: 400

### Line Heights
- 1, 1.05, 1.1, 1.2, 1.3, 1.4 (body)

### Letter Spacing
- -0.01em (main), -0.02em, -0.03em, 0em

## Spacing

### Base Scale
```css
--_spacing---space--1: 0.5rem   (8px)
--_spacing---space--2: 0.75rem  (12px)
--_spacing---space--3: 1rem     (16px)
--_spacing---space--3-5: 1.25rem (20px)
--_spacing---space--4: 1.5rem   (24px)
--_spacing---space--5: 2rem     (32px)
--_spacing---space--6: clamp(2rem → 2.5rem)
--_spacing---space--7: 3rem     (48px)
--_spacing---space--8: 4rem     (64px)
--_spacing---space--9: 5rem     (80px)
```

### Section Spacing
```css
--_spacing---section-space--xsmall: 5rem
--_spacing---section-space--small: clamp(3rem → 6rem)
--_spacing---section-space--main: clamp(4rem → 7rem)
--_spacing---section-space--large: clamp(7rem → 11.25rem)
--_spacing---section-space--page-top: clamp(6.25rem → 8.75rem)
```

### Container & Gutter
```css
--site--margin: clamp(1.25rem → 3.75rem)
--site--gutter: 1rem
```

## Border Radius
```css
--radius--small: 0.5rem   (8px)
--radius--main: 1rem      (16px)
--radius--round: 100vw    (pill)
```

## Borders
```css
--border-width--main: 0.0625rem  (1px)
```

## Animations / Transitions

### Card hover - g_card
- Image scales to 1.05 + rotates on hover
- Each nth-child has a different rotation: 1.8deg, -3.2deg, 2.9deg, -1.4deg, 3.5deg, -2.5deg...
- `transition: all 50ms ease` on g_visual_img

### Stories card
- `.stories_main_card_icon`: scales to 1.8 on hover

### Nav link color bar
- Sequential opacity transitions with staggered delays (0s, 0.15s, 0.3s)

## Smooth Scroll
- **Lenis v1.3.4** - `https://unpkg.com/lenis@1.3.4/dist/lenis.css`
- Lenis CSS needs to be included globally

## Animation Libraries
- **GSAP** with ScrollTrigger
- **Rive** (@rive-app/canvas@2.35.2) - used for hero animation canvas
- **text-anim** / **split-text** attributes — GSAP-driven text animations

## Favicon & Icons
- Favicon: `https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/681e121b52f97ed0b2098aab_Favicon.png`
- Apple touch icon: `https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/681e121f9445a06741087852_Webclip.png`
- OG image: `https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/6846454bda26628fcf51d54c_9650916b48ce089735bcc21cc8e43f2f_OpenGraph%20-%20Home.png`
