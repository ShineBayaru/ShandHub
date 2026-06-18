---
name: Gobi Horizon
colors:
  surface: '#f6fafe'
  surface-dim: '#d6dade'
  surface-bright: '#f6fafe'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f0f4f8'
  surface-container: '#eaeef2'
  surface-container-high: '#e4e9ed'
  surface-container-highest: '#dfe3e7'
  on-surface: '#171c1f'
  on-surface-variant: '#434654'
  inverse-surface: '#2c3134'
  inverse-on-surface: '#edf1f5'
  outline: '#737685'
  outline-variant: '#c3c6d6'
  surface-tint: '#0c56d0'
  primary: '#003d9b'
  on-primary: '#ffffff'
  primary-container: '#0052cc'
  on-primary-container: '#c4d2ff'
  inverse-primary: '#b2c5ff'
  secondary: '#735c00'
  on-secondary: '#ffffff'
  secondary-container: '#fed65b'
  on-secondary-container: '#745c00'
  tertiary: '#004f20'
  on-tertiary: '#ffffff'
  tertiary-container: '#006a2d'
  on-tertiary-container: '#5aef82'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2ff'
  primary-fixed-dim: '#b2c5ff'
  on-primary-fixed: '#001848'
  on-primary-fixed-variant: '#0040a2'
  secondary-fixed: '#ffe088'
  secondary-fixed-dim: '#e9c349'
  on-secondary-fixed: '#241a00'
  on-secondary-fixed-variant: '#574500'
  tertiary-fixed: '#6bff8f'
  tertiary-fixed-dim: '#4ae176'
  on-tertiary-fixed: '#002109'
  on-tertiary-fixed-variant: '#005321'
  background: '#f6fafe'
  on-background: '#171c1f'
  surface-variant: '#dfe3e7'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-md:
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
  container-max: 1200px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
  stack-sm: 12px
  stack-md: 24px
  stack-lg: 48px
---

## Brand & Style
The design system is engineered to foster trust and accessibility for the residents and visitors of Sainshand. The brand personality is **Reliable, Welcoming, and Communitarian**, bridging the gap between a modern digital marketplace and the grounded reality of a desert hub. 

The aesthetic follows a **Modern Corporate** style with a high-degree of polish and warmth. It prioritizes clarity through generous white space and a structured hierarchy, ensuring that the interface feels professional yet locally resonant. The emotional response should be one of confidence—users must feel that the information is verified, current, and easy to find under the vast Mongolian sky.

## Colors
The palette is rooted in the identity of the Gobi. 
- **Primary (Royal Blue):** Symbolizes the "Eternal Blue Sky" and evokes professional reliability. It is used for primary actions, active states, and branding.
- **Secondary (Desert Gold):** Inspired by the sands of Sainshand, this color is reserved for "Premium" highlights, ratings, and distinctive accents to elevate the user experience.
- **Surface & Backgrounds:** We use a "Clean Light" approach. Surfaces are pure white (#FFFFFF), while the base background uses a cool light gray to provide subtle contrast for cards.
- **Semantic Accents:** Green is strictly for "Verified" statuses and open hours. Red is used for emergency services, alerts, and critical tags.

## Typography
This design system utilizes **Inter** for its exceptional legibility in both Latin and Cyrillic scripts, which is essential for the Mongolian context. 
- **Headlines:** Set with tight letter-spacing and bold weights to provide a strong structural anchor.
- **Body Text:** Uses a generous line height to ensure readability during long browsing sessions.
- **Labels:** Small caps or bold weights are used for category tags and metadata to create a clear visual distinction from narrative content.
- **Hierarchy:** Priority is given to the Service Name (Headline-MD) and Distance/Category (Label-MD).

## Layout & Spacing
The layout employs a **Fluid Grid** system that transitions into a fixed-width container on larger displays to maintain readability.
- **Desktop:** A 12-column grid with 24px gutters. Content is centered within a 1200px max-width container.
- **Mobile:** A single-column stack with 16px side margins. 
- **Rhythm:** We use an 8px base unit. Component internal padding should follow a 16px (2x) or 24px (3x) logic to maintain a spacious, modern feel.
- **Sectioning:** Large vertical gaps (48px+) are used to separate different service categories (e.g., "Featured" vs. "New Listings") to prevent visual clutter.

## Elevation & Depth
Depth is created through **Ambient Shadows** and **Tonal Layering** rather than harsh borders.
- **Level 0 (Background):** Light gray (#F8FAFC) to define the workspace.
- **Level 1 (Standard Cards):** White background with a soft, diffused shadow (0px 4px 20px rgba(0, 0, 0, 0.05)).
- **Level 2 (Hover/Active):** Slightly deeper shadow (0px 8px 30px rgba(0, 0, 0, 0.08)) and a 1px neutral border to make the element "pop."
- **Level 3 (Modals/Overlays):** High-contrast shadows with a 10% backdrop blur on the background to focus user attention.
- **Premium Depth:** Premium listings use a thin 1.5px Desert Gold border instead of an increased shadow to denote value without breaking the grid.

## Shapes
The shape language is **distinctly rounded** to evoke friendliness and modern accessibility.
- **Buttons & Inputs:** Use the standard 0.5rem (8px) radius.
- **Cards:** Use the `rounded-xl` (1.5rem / 24px) setting to create a soft, container-like feel for service listings.
- **Category Icons:** Should be contained within circular or highly rounded "squircle" backgrounds.
- **Badges:** Use a fully pill-shaped (capsule) geometry to distinguish them from interactive buttons.

## Components
- **Search Bar:** A prominent, high-elevation component. It features a split design: Category dropdown on the left, Text input in the center, and a "Search" button (Primary Blue) on the right.
- **Service Cards:** Feature a top-aligned image (aspect ratio 16:9), followed by a content area with the service name, a Green "Open" indicator, and a Star rating in Desert Gold. 
- **Category Grid:** Large, center-aligned icons with a circular background. The icon itself should be a single-color glyph in Primary Blue.
- **Premium Badge:** A small, elegant tag in Desert Gold with white text, placed in the top-left corner of the card image.
- **Buttons:**
    - *Primary:* Solid Royal Blue with white text.
    - *Secondary:* Ghost style with a Blue outline or Solid Gold for "Call Now" actions.
- **Status Indicators:** Use "Dot + Text" format. A pulsing Green dot for "Currently Open," a static Gray dot for "Closed."