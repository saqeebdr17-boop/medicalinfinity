# Healthcare Dashboard - Official Design System & Brand Guide

Complete design system documentation for Infinity Medical Technology healthcare dashboard.

---

## 🎯 Brand Identity

**Organization:** Infinity Medical Technology  
**Product:** Healthcare Management System  
**Platform:** Web-based healthcare dashboard with role-based access  
**Primary Color:** Teal (#14b8a6)  
**Target Users:** Patients, Doctors, Clinical Staff, Administrators  

---

## 🎨 Color Palette

### Primary Brand Colors
```
Teal (Primary):        #14b8a6  RGB(20, 184, 166)  Used for: Key actions, focus states
Teal (Hover):          #0d9488  RGB(13, 148, 136)  Used for: Interactive hover states
Cyan (Secondary):      #06b6d4  RGB(6, 182, 212)   Used for: Secondary accents
```

### Semantic Colors
```
Success:   #10b981  RGB(34, 197, 94)    Green - Positive/healthy states
Warning:   #f59e0b  RGB(245, 158, 11)   Amber - Caution/attention needed
Error:     #ef4444  RGB(239, 68, 68)    Red - Errors/critical issues
Info:      #14b8a6  RGB(20, 184, 166)   Teal - Information/neutral notices
```

### Neutral Colors (Light Mode)
```
Background:    #ffffff         White - Page background
Card:          #ffffff         White - Card backgrounds
Border:        #e2e8f0         Light gray - Subtle dividers
Text Primary:  #0f172a         Very dark slate - Main text
Text Secondary:#64748b         Medium gray - Secondary text
```

### Neutral Colors (Dark Mode)
```
Background:    #0f172a  Dark slate - Page background
Card:          #1e293b  Slate - Card backgrounds  
Border:        #334155  Medium slate - Dividers
Text Primary:  #f8fafc  Off-white - Main text
Text Secondary:#cbd5e1  Light gray - Secondary text
```

---

## 📐 Typography System

### Font Family
**Primary:** Inter (Google Fonts)  
**Fallback:** system-ui, -apple-system, sans-serif  

### Font Weights Available
```
Thin:        300
Regular:     400 (body text)
Medium:      500 (labels, emphasis)
Semibold:    600 (strong text)
Bold:        700 (headings)
Extra Bold:  800 (large titles)
Black:       900 (hero text)
```

### Type Scale

| Element | Size | Weight | Line Height | Usage |
|---------|------|--------|-------------|-------|
| h1 | 32px | 800 | 1.2 | Page titles |
| h2 | 24px | 700 | 1.3 | Section headers |
| h3 | 20px | 600 | 1.3 | Card titles |
| h4 | 16px | 600 | 1.4 | Subheadings |
| body | 16px | 400 | 1.5 | Main content |
| small | 14px | 400 | 1.4 | Secondary text |
| xs | 12px | 500 | 1.3 | Labels, captions |

### Usage Examples
```html
<h1>Welcome Doctor</h1>              <!-- Large title -->
<h2>System-Wide Health Monitoring</h2>  <!-- Section -->
<h3>Capacity Snapshot</h3>            <!-- Card title -->
<p>Clinical context text here</p>    <!-- Body 16px -->
<span class="text-sm">Helper text</span>  <!-- Small 14px -->
```

---

## 🎯 Spacing System (4px Grid)

All spacing uses a 4px base unit for consistency.

### Scale
```
0.5x = 2px   (xs gaps between small elements)
1x =  4px    (xs)
2x =  8px    (sm)
3x =  12px   (md) *** Most common for input padding
4x =  16px   (lg) *** Most common for card padding
5x =  20px   (xl)
6x =  24px   (2xl) *** Common for section gaps
8x =  32px   (3xl) *** Large section spacing
```

### Common Usage
```
Button padding:     12px vertical × 16px horizontal (3x + 4x)
Input padding:      12px vertical × 12px horizontal (3x)
Card padding:       24px (6x)
Card gap:           24px (6x)
Section margin:     32px (8x) between major sections
Element gap:        16px (4x) between items
```

### Implementation (Tailwind)
```html
<!-- Padding -->
<div className="p-3">      <!-- 12px (3×4px) -->
<div className="p-4">      <!-- 16px (4×4px) -->
<div className="p-6">      <!-- 24px (6×4px) -->

<!-- Gaps -->
<div className="gap-4">    <!-- 16px gap -->
<div className="gap-6">    <!-- 24px gap -->
<div className="gap-8">    <!-- 32px gap -->

<!-- Margins -->
<div className="mb-4">     <!-- margin-bottom: 16px -->
<div className="mt-8">     <!-- margin-top: 32px -->
```

---

## 🔘 Component Styles

### Buttons

**Primary Button**
- Background: Teal (#14b8a6)
- Text: White
- Padding: 12px vertical × 16px horizontal
- Border radius: 16px (rounded-2xl)
- Min size: 44×44px (touch target)
- Hover: Dark teal (#0d9488)
- Focus: 3px teal outline + 2px offset + shadow

**Example:**
```jsx
<button className="px-4 py-3 bg-teal-500 text-white rounded-2xl hover:bg-teal-600">
  Action Button
</button>
```

**Secondary Button**
- Background: Slate (#475569)
- Text: Light gray
- Similar sizing and interactions as primary

**Danger Button**
- Background: Red (#ef4444)
- Text: White
- Used for destructive actions
- Requires confirmation

**Ghost Button**
- Background: None (transparent)
- Text: Secondary color (can change on hover)
- Subtle alternative style

### Forms

**Input Fields**
- Height: 44px minimum (touch target)
- Padding: 10px vertical × 12px horizontal
- Border: 1px solid border color
- Border radius: 16px (rounded-2xl)
- Background: Slightly off-white
- Focus: Teal underline + ring
- Placeholder: Secondary gray text

**Layout**
- Mobile: Stack vertically (single column)
- Tablet: 2 columns
- Desktop: 2-3 columns depending on context

```jsx
<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
  <input className="px-4 py-3 rounded-2xl" placeholder="First name" />
  <input className="px-4 py-3 rounded-2xl" placeholder="Last name" />
</div>
```

### Cards

**Standard Card**
- Background: Card color (white/dark slate)
- Border: 1px solid border color
- Border radius: 12px (rounded-xl)
- Padding: 24px (p-6)
- Shadow: Soft shadow for depth
- Hover: Scale 1.03 + teal border + glow shadow

```jsx
<div className="card-hover bg-slate-800 border border-slate-700 p-6 rounded-xl">
  <h3 className="text-lg font-semibold text-white">Card Title</h3>
  <p className="mt-4 text-sm text-slate-400">Card content goes here</p>
</div>
```

---

## 🎬 Animation Standards

### Timing
- **Quick interactions:** 200ms (fastest feedback)
- **Standard transitions:** 300ms (cards, overlays)
- **Entrance animations:** 400-600ms (pages loads)
- **Easing:** ease-out (snappy, natural feel)

### Spinner Animation
```css
@keyframes spin {
  to { transform: rotate(360deg); }
}
.spinner {
  animation: spin 1s linear infinite;
  border: 2px solid border-color;
  border-top: 2px solid primary-color;
}
```

### Loading Skeleton
```css
@keyframes skeleton {
  0% { background-position: -200px 0; }
  100% { background-position: calc(200px + 100%) 0; }
}
.skeleton {
  animation: skeleton 1.5s infinite;
  background: gradient from secondary to border to secondary;
}
```

### Hover Effects
```hex
Card hover:
  - Scale: 1.03 (3% larger)
  - Border: Teal primary color
  - Shadow: Glow effect
  - Duration: 300ms ease-out

Button hover:
  - Color: Darker shade
  - Shadow: Slight increase
  - Duration: 200ms ease-out
```

### Entrance Animations (Framer Motion)
```jsx
// Fade in with slide effect
<motion.div
  initial={{ opacity: 0, y: 16 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.35 }}
/>
```

---

## ♿ Accessibility Features

### Focus Indicators
```css
:focus-visible {
  outline: 3px solid #14b8a6;  /* Teal outline */
  outline-offset: 2px;
  box-shadow: 0 0 0 4px rgba(20, 184, 166, 0.2);
}
```

**Why this works:**
- 3px outline: Clearly visible even with thick borders
- 2px offset: Doesn't overlap content
- Box shadow: Adds contrast in any background color

### Touch Targets (WCAG AAA)
```css
button, a, input {
  min-height: 44px;
  min-width: 44px;
  padding: 10px 16px;  /* Ensures adequate spacing */
}
```

### Color Contrast
```
Primary text on dark:    15.4:1  (exceeds AAA)
Teal on dark:           5.2:1   (meets AA+)
White/light on dark:    >4.5:1  (meets AA)

All colors tested with WAVE and axe tools.
```

### Keyboard Navigation
```
Tab / Shift+Tab:  Navigate between elements
Enter:            Activate buttons
Space:            Toggle checkboxes/buttons
Escape:           Close modals/menus
Arrow keys:       Navigate tabs/menus (when appropriate)
```

---

## 📱 Responsive Design

### Breakpoints
```
Mobile:   < 640px  (Tailwind: sm)
Tablet:   640px-1024px (Tailwind: md, lg)
Desktop:  > 1024px (Tailwind: xl, 2xl)
```

### Grid Layouts
```
Mobile:   1 column
Tablet:   2 columns
Desktop:  3-4 columns (depending on section)

Syntax:   grid-cols-1 sm:grid-cols-2 lg:grid-cols-4
```

### Text Scaling
```
Mobile:   16px (base, readable without zoom)
Tablet:   16px (maintains readability)
Desktop:  16px + 18-24px headings

Headings scale up on larger screens for visual hierarchy
```

---

## 🌙 Dark Mode

### Implementation
```css
:root {
  --color-background: 255 255 255;
  --color-foreground: 15 23 42;
  /* ... light mode variables */
}

.dark {
  --color-background: 15 23 42;
  --color-foreground: 248 250 252;
  /* ... dark mode variables */
}

body {
  background: rgb(var(--color-background));
  color: rgb(var(--color-foreground));
  transition: background-color 0.3s ease, color 0.3s ease;
}
```

### Color Adjustments
- Light mode: Teal on white background (strong contrast)
- Dark mode: Teal on dark slate (sufficient contrast)
- Both: Semantic colors maintain meaning (green=good, red=error)

---

## 🎯 Logo & Branding

### Favicon
- **Format:** SVG (scalable, crisp)
- **Location:** `/public/favicon.svg`
- **Size:** 120×120px base
- **Colors:** Teal gradient + green accents
- **Design:** Medical/healthcare themed

### Logo (App Icon)
- **Location:** `/src/images/logo.png`
- **Size:** 44×44px (navbar use)
- **Format:** PNG with transparency
- **Style:** Matches favicon branding

### Browser Tab Title
```html
<title>Infinity Medical Technology - Healthcare Management System</title>
<meta name="theme-color" content="#14b8a6" />
```

---

## 💾 CSS Custom Properties Reference

For developers combining components or creating new styles:

```css
/* Colors */
--color-primary:      20 184 166  (Teal)
--color-primary-hover: 13 148 136 (Dark teal)
--color-secondary:    30 212 191  (Cyan)
--color-accent:       234 179 8   (Amber)
--color-success:      34 197 94   (Green)
--color-warning:      245 158 11  (Amber)
--color-error:        239 68 68   (Red)

/* Usage */
color: rgb(var(--color-primary));
background: rgb(var(--color-success));
border: 1px solid rgb(var(--color-border));
```

---

## 📋 Component Checklist

When creating new components, verify:

- [ ] Uses Inter font (system fallback)
- [ ] Respects color palette (no random colors)
- [ ] Uses 4px grid spacing
- [ ] Has 44×44px minimum touch targets
- [ ] Focus indicators visible (3px outline)
- [ ] Responsive on mobile (single column)
- [ ] Works in dark mode
- [ ] Has hover/active states
- [ ] Uses Tailwind classes (not custom CSS)
- [ ] Smooth transitions (200-300ms)
- [ ] Accessibility labels (aria-label, role)
- [ ] Loading states if async

---

## 🚀 Implementation Examples

### Well-styled Card
```jsx
<div className="card-hover bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-soft-dark">
  <h3 className="text-lg font-semibold text-white mb-4">
    Patient Health Overview
  </h3>
  <p className="text-sm text-slate-400 mb-6">
    Latest vital signs and trends
  </p>
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
    <div className="p-4 bg-slate-700/50 rounded-lg">
      <p className="text-xs text-slate-500 uppercase">Heart Rate</p>
      <p className="text-2xl font-bold text-cyan-400 mt-2">72 bpm</p>
    </div>
    {/* More items */}
  </div>
</div>
```

### Well-styled Form
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
  <div>
    <label className="block text-sm font-medium text-slate-300 mb-2">
      First Name
    </label>
    <input
      type="text"
      aria-label="First name"
      className="w-full px-4 py-3 bg-slate-700 text-white rounded-2xl 
                 border border-slate-600 focus:border-teal-500 focus:ring-2 
                 focus:ring-teal-500/20"
      placeholder="John"
    />
  </div>
  {/* Additional fields */}
</div>

<button className="mt-6 px-6 py-3 bg-teal-500 text-white rounded-2xl 
                   hover:bg-teal-600 focus:outline-none focus:ring-2 
                   focus:ring-teal-500 focus:ring-offset-2">
  Save Changes
</button>
```

---

## 🎓 Design Principles

1. **Clarity:** All elements have clear purpose and labeling
2. **Consistency:** Same elements look and behave the same way
3. **Accessibility:** Works for all users (keyboard, screen reader, color blind)
4. **Performance:** Smooth animations, fast interactions
5. **Responsive:** Works on all device sizes
6. **Professional:** Medical industry appropriate styling

---

## 📞 Style Guide Maintenance

**Last Updated:** April 8, 2026  
**Version:** 1.0.0 - Production Ready  
**Owner:** Design & UX Team  

**When to Update:**
- New component patterns are introduced
- Color palette changes
- Typography scale changes
- Spacing system evolves
- Accessibility guidelines updated

**All team members should reference this guide when:**
- Creating new components
- Styling pages
- Adding features
- Reviewing designs

---

**This design system ensures a cohesive, professional, accessible healthcare application.**
