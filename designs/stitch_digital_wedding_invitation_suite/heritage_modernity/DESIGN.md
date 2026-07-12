---
name: Heritage & Modernity
colors:
  surface: '#fbf9f5'
  surface-dim: '#dbdad6'
  surface-bright: '#fbf9f5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3ef'
  surface-container: '#efeeea'
  surface-container-high: '#eae8e4'
  surface-container-highest: '#e4e2de'
  on-surface: '#1b1c1a'
  on-surface-variant: '#584141'
  inverse-surface: '#30312e'
  inverse-on-surface: '#f2f0ed'
  outline: '#8c7071'
  outline-variant: '#e0bfbf'
  surface-tint: '#af2b3e'
  primary: '#570013'
  on-primary: '#ffffff'
  primary-container: '#800020'
  on-primary-container: '#ff828a'
  inverse-primary: '#ffb3b5'
  secondary: '#795555'
  on-secondary: '#ffffff'
  secondary-container: '#fbcccc'
  on-secondary-container: '#785454'
  tertiary: '#735c00'
  on-tertiary: '#ffffff'
  tertiary-container: '#cca730'
  on-tertiary-container: '#4f3d00'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdada'
  primary-fixed-dim: '#ffb3b5'
  on-primary-fixed: '#40000b'
  on-primary-fixed-variant: '#8e0f28'
  secondary-fixed: '#ffdad9'
  secondary-fixed-dim: '#eabbbb'
  on-secondary-fixed: '#2e1415'
  on-secondary-fixed-variant: '#5f3e3f'
  tertiary-fixed: '#ffe088'
  tertiary-fixed-dim: '#e9c349'
  on-tertiary-fixed: '#241a00'
  on-tertiary-fixed-variant: '#574500'
  background: '#fbf9f5'
  on-background: '#1b1c1a'
  surface-variant: '#e4e2de'
typography:
  headline-xl:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
  headline-md:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-max: 1280px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
  stack-xl: 64px
---

## Brand & Style
The design system balances the high-end tactile feel of traditional Indian wedding stationery with the efficiency of a modern SaaS platform. It targets couples and wedding planners who value cultural heritage but demand a seamless, contemporary digital experience.

The aesthetic is a blend of **Minimalism** and **Modern Corporate**, characterized by generous whitespace, sophisticated editorial layouts, and high-quality typography. To reflect the premium nature of the service, the UI evokes the feeling of unboxing a physical luxury invitation—using depth, soft transitions, and a curated color palette to create an emotional connection.

## Colors
The palette is rooted in tradition but executed with modern restraint. 

- **Primary (Deep Burgundy):** Used for primary actions, critical navigation points, and brand-heavy elements. It provides the "royal" weight necessary for wedding contexts.
- **Secondary (Muted Blush):** Used for subtle backgrounds, secondary buttons, and active states in lists. It softens the high contrast of the burgundy.
- **Tertiary (Subtle Gold):** Reserved for decorative accents, border highlights, and status indicators. It should be used sparingly as a "metal" finish.
- **Neutral (Ivory):** The foundation of the entire system. It replaces pure white to prevent visual fatigue and adds a warm, paper-like quality to the interface.

## Typography
The typography system uses a classic Serif/Sans-Serif pairing. **Playfair Display** provides the editorial, high-fashion weight required for headings and emotional storytelling. **Inter** handles all functional UI, data entry, and long-form body text to ensure maximum legibility and a modern SaaS feel.

- **Headlines:** Use Playfair Display with tighter letter spacing for a "locked-in" premium look.
- **Body & UI:** Use Inter. For labels and buttons, utilize the medium or semi-bold weights in uppercase with increased letter spacing to create a sense of order and hierarchy.

## Layout & Spacing
The layout follows a 12-column fluid grid for desktop and a single-column flow for mobile. 

- **Whitespace:** Use generous margins (64px+) between sections to allow content to "breathe," mimicking the layout of physical wedding invites.
- **Vertical Rhythm:** A base 8px unit governs all spacing. 
- **Content Width:** Reading areas should be constrained to a max-width of 720px for optimal legibility, while image-heavy galleries or dashboards can expand to the full container.

## Elevation & Depth
Depth is created through **Tonal Layering** and **Ambient Shadows** rather than harsh borders.

- **Surfaces:** Use the Ivory neutral as the base level. Cards should use pure white (#FFFFFF) with a very soft, diffused shadow (Blur: 20px, Opacity: 4%, Color: Burgundy-tinted black).
- **Interactive States:** On hover, elements should lift slightly (y-offset increase) and the shadow opacity should subtly deepen.
- **Gold Accents:** Use thin (1px) gold borders for "Special" containers or call-outs to create a distinct layer of importance without adding visual weight.

## Shapes
The shape language is soft and approachable. 

- **Primary Containers:** Cards and main UI sections use a `rounded-xl` (24px) corner radius to create a soft, high-end look.
- **Buttons & Inputs:** Use a standard `rounded-md` (8px) for functional elements to maintain a sense of SaaS precision.
- **Floral Motifs:** Delicate, line-art floral icons should be used as background watermarks or section dividers to reinforce the wedding theme.

## Components

- **Buttons:** 
  - *Primary:* Deep Burgundy background, white text, 8px radius. High-impact.
  - *Secondary:* Ivory background, Gold border (1px), Gold text. Elegant and subtle.
- **Input Fields:** Minimalist design with a bottom-border only (1px Blush) that transitions to Burgundy on focus. Labels use the `label-md` style.
- **Cards:** White background, 24px radius, soft ambient shadow. Used for event details, guest lists, and RSVP summaries.
- **Chips/Badges:** Muted Blush background with Burgundy text for status like "Confirmed" or "Pending."
- **Floral Dividers:** A specific component consisting of a thin Gold line with a minimalist floral icon in the center, used to separate major page sections.
- **Date Pickers:** Should emphasize the "Calendar" as a premium visual, using Playfair Display for the Month/Year and Burgundy circles for the selected date.