# Fitness Analytics Web Application Design Spec

## 1. Project Overview
This document specifies the responsive layout behaviors, design tokens, and CSS properties implemented for the core fitness analytics dashboard application.

## 2. Visual Design Requirements

### Color System (Dark Theme)
The application utilizes a rich dark aesthetic with warm, high-contrast neon accents.
- **Backgrounds:** Primary (`#1A0F0A`), Secondary (`#22130D`)
- **Accent:** Primary (`#FF7A1A`), Glow (`rgba(255,122,26,0.2)`)
- **Text:** Primary (`#FFFFFF`), Secondary (`#B3A9A3`)
- **Action/Status:** Success (`#22C55E`), Warning (`#F59E0B`), Danger (`#EF4444`), Info (`#3B82F6`)
- **Borders:** `rgba(255,255,255,0.08)`

### Layout Dimensions & Borders
- **Spacing Scale:** Base 8px
- **Card Padding:** 20–24px
- **Section Gap:** 32px
- **Radius:** Cards (16px), Buttons (10px), Pills (999px)
- **Shadows:** Floating elements use `0 4px 20px rgba(0,0,0,0.4)` overlaid with accent glows.

## 3. Responsive Breakpoints & Flexbox Flow

### Desktop (≥1024px)
- Content scales up to a maximum width (`max-w-6xl` or `1440px`).
- Analytics and dashboard layouts use rows (`flex-row`) to place metrics alongside interactive panels.
- Hover states (lift + brightness filters) are active.

### Tablet (768px - 1023px)
- Stat cards flow dynamically using `flex-wrap` and minimum widths.
- Charts stack vertically if horizontal real estate becomes constrained (`flex-col`).

### Mobile (≤767px)
- **Fluid Layout:** Single-column design (`flex-col`); all panels scale fully end-to-end.
- **Tap Targets:** Elements utilize larger min-heights (≥44px) to ensure touch accessibility.
- **Tables -> Cards:** Dense data grids (e.g., weekly summaries) naturally wrap lines and adopt vertical alignment (stacking metric labels above values) seamlessly instead of horizontally scrolling.
- **Spacing:** Inner padding is generally scaled down to 16px to conserve vertical space.

## 4. Components & Interactions
- **Flexibility Patterns:** Throughout the application, static css `grid` rules have been swapped for CSS Flexbox (`flex`, `flex-wrap`, `justify-between`). This allows for dynamic resizing without rigid column constraints.
- **Transitions:** Buttons and cards use a 150-250ms ease function for hover and active transform states.
- **Accessibility Check:** Tested to maintain a contrast ratio upwards of 4.5:1.
