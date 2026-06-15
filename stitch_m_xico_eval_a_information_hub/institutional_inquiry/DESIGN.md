---
name: Editorial Evidence
colors:
  surface: '#f8f9ff'
  surface-dim: '#d7dae3'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f1f3fc'
  surface-container: '#eef4ff'
  surface-container-high: '#e6e8f1'
  surface-container-highest: '#e0e2eb'
  on-surface: '#181c22'
  on-surface-variant: '#43474e'
  inverse-surface: '#2d3037'
  inverse-on-surface: '#eef0fa'
  outline: '#74777e'
  outline-variant: '#c4c6ce'
  surface-tint: '#4d5f7b'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#061c34'
  on-primary-container: '#7285a2'
  inverse-primary: '#b4c8e7'
  secondary: '#b52520'
  on-secondary: '#ffffff'
  secondary-container: '#ff5b4e'
  on-secondary-container: '#600003'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#311305'
  on-tertiary-container: '#aa7864'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d3e3ff'
  primary-fixed-dim: '#b4c8e7'
  on-primary-fixed: '#061c34'
  on-primary-fixed-variant: '#354862'
  secondary-fixed: '#ffdad5'
  secondary-fixed-dim: '#ffb4aa'
  on-secondary-fixed: '#410002'
  on-secondary-fixed-variant: '#92040a'
  tertiary-fixed: '#ffdbce'
  tertiary-fixed-dim: '#f4b9a3'
  on-tertiary-fixed: '#311305'
  on-tertiary-fixed-variant: '#653c2c'
  background: '#f9f9ff'
  on-background: '#181c22'
  surface-variant: '#e0e2eb'
  success-muted: '#ecfdf5'
  success-text: '#064e3b'
  warning-muted: '#fff7ed'
  warning-text: '#7c2d12'
  info-muted: '#eff6ff'
  info-text: '#1e3a8a'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 30px
    fontWeight: '600'
    lineHeight: 38px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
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
  base: 8px
  margin-mobile: 16px
  margin-desktop: 64px
  gutter: 24px
  max-width: 1280px
  section-padding: 96px
---

## Brand & Style
The brand identity is "Editorial Evidence"—a sophisticated blend of academic rigor and modern journalism. It is designed for a target audience of policymakers, researchers, and engaged citizens who value data integrity and clarity.

The visual style is **Corporate / Modern** with a strong **Editorial** influence. It prioritizes information hierarchy through high-contrast typography and a structured grid. The aesthetic is clean and authoritative, utilizing generous whitespace and a refined color palette to make complex data feel accessible and trustworthy. The emotional response should be one of serious reflection, transparency, and civic empowerment.

## Colors
The palette is anchored by a deep "Midnight Navy" (#00152d) which provides institutional authority, contrasted with a vibrant "Coral Red" (#E84A3F) used selectively for calls to action and critical data points. 

Backgrounds utilize a very soft blue-tinted white (#f8f9ff) to reduce eye strain and distinguish the UI from generic white-label sites. Neutral tones are used strictly for secondary text and structural borders to maintain a high-contrast ratio that favors legibility. Specialized semantic colors (Emerald, Blue, Orange) are reserved for category-specific tagging and data visualization.

## Typography
The system relies exclusively on **Inter** to achieve a systematic and utilitarian feel. Hierarchy is established through aggressive scale shifts and weight variations rather than font mixing.

- **Display levels** use tight letter spacing and heavy weights to command attention, particularly for hero sections and impact counters.
- **Body copy** maintains a generous line height for long-form reading.
- **Labels** are frequently uppercased with increased tracking to differentiate them from prose, used primarily for categories, tags, and navigation.

## Layout & Spacing
The system uses a **fixed grid** approach for desktop, centering content within a 1280px container to ensure readability on wide displays. 

- **Desktop:** 12-column grid with 24px gutters and wide 64px outer margins.
- **Mobile:** Single column with 16px margins.
- **Rhythm:** Vertical spacing between major sections is generous (96px) to allow the editorial content to "breathe." Horizontal spacing between related elements (like cards in a grid) follows an 8px base unit.

## Elevation & Depth
Depth is created through **Tonal Layers** and **Ambient Shadows**. 

1. **Surface Tiers:** Backgrounds alternate between `surface` (#f8f9ff) and `surface-container` (#eef4ff) to define content blocks without the need for heavy borders.
2. **Editorial Shadows:** Interactive cards use an extremely subtle, diffused shadow (rgba(0,0,0,0.04)). On hover, these shadows intensify slightly and the element translates upwards, creating a tactile "lifting" effect.
3. **Glassmorphism:** Navigation bars and data dashboards use a light backdrop-blur (8px - 12px) with a semi-transparent white/navy overlay to maintain context of the background while providing clear foreground separation.

## Shapes
The shape language is **Rounded**, favoring 12px to 24px corners to soften the "institutional" feel of the navy-heavy palette.

- **Standard Buttons & Cards:** 12px (rounded-xl)
- **Large Hero Containers:** 24px (3xl)
- **Badges & Tags:** Fully pill-shaped (9999px)
- **Inputs:** 12px (rounded-xl) to match button styling for a cohesive form experience.

## Components
- **Buttons:** 
  - *Primary:* Filled "Coral Red" (#E84A3F), white text, uppercase label, 12px corners.
  - *Secondary:* Outlined with `neutral-outline` or `primary` color, with a light hover state.
- **Chips / Badges:** Small, pill-shaped, using muted background variants of categorical colors with high-contrast text.
- **Cards:** White backgrounds with the "Editorial Shadow." Images within cards should have no rounding at the top to sit flush with the card container, or uniform rounding if floating.
- **Inputs:** Large, 16px vertical padding, subtle borders (#c4c6cf). Focus states should use a 1px solid Primary Navy ring.
- **Progress Bars:** Thick, 16px height, fully rounded ends. Use high-contrast color pairings (Secondary vs. Surface-Container) to show data variances.
- **Navigation:** Fixed top bar, 80px height, with a hairline bottom border (#c4c6cf).