# Accessibility Quick Start Guide for Developers

A quick reference for maintaining WCAG 2.1 AA compliance when developing new features.

## 5-Minute Accessibility Checklist for Every Component

Copy-paste this checklist into every new component:

```jsx
// ✅ ACCESSIBILITY CHECKLIST
// [ ] All interactive elements have tabindex or are HTML elements
// [ ] Focus indicators are visible (inherited from base CSS)
// [ ] Region/section has aria-label
// [ ] Lists use role="list" and role="listitem"
// [ ] Icons are aria-hidden="true"
// [ ] Images have alt text
// [ ] Form inputs have aria-label or <label>
// [ ] Buttons have descriptive text or aria-label
// [ ] Color is not sole indicator of meaning
// [ ] Contrast ratio ≥ 4.5:1 for text
// [ ] Dynamic content uses aria-live
```

---

## Copy-Paste Templates

### Section/Region
```jsx
<section role="region" aria-label="Brief description of content">
  <h2>Section Title</h2>
  {/* Content */}
</section>
```

### List
```jsx
<div role="list" aria-label="List of items">
  {items.map((item) => (
    <div key={item.id} role="listitem" aria-label={item.name}>
      {item.content}
    </div>
  ))}
</div>
```

### Card/Box
```jsx
<div role="region" aria-label="Card title: card content summary">
  <h3>Title</h3>
  <p>Content...</p>
</div>
```

### Button
```jsx
<button
  type="button"
  onClick={handler}
  aria-label="Action description"
>
  Button Text
</button>
```

### Icon (Decorative)
```jsx
<IconComponent aria-hidden="true" />
```

### Icon (Meaningful)
```jsx
<IconComponent aria-label="Description of what icon means" />
```

### Form Input
```jsx
<input
  type="text"
  aria-label="Input field label"
  placeholder="Placeholder text"
/>
```

### Form Select
```jsx
<select aria-label="Option type">
  <option value="">Select an option</option>
  <option value="option1">Option 1</option>
</select>
```

### Dynamic Status
```jsx
<p aria-live="polite" aria-atomic="true">
  Status: {status}
</p>
```

### Chart
```jsx
<div role="img" aria-label="Chart description">
  <svg>{/* Chart SVG */}</svg>
</div>
<div className="chart-legend" role="region" aria-label="Chart legend">
  <div><span aria-hidden="true" className="color-box"></span> Label</div>
</div>
<p className="chart-description">Data summary in plain text</p>
```

---

## Color Contrast Reference

### Quick Contrast Check
```
Primary Teal (#14b8a6) on Dark (#0f172a):
- Text: 5.2:1 ✅ (needs 4.5:1)

White (#ffffff) on Dark (#0f172a):
- Text: 15.4:1 ✅

Cyan (#06b6d4) on Slate (#1e293b):
- Text: 4.8:1 ✅

Yellow (#fbbf24) on Dark (#1a2638):
- Text: 7.2:1 ✅
```

**Rule:** Text color contrast must be ≥ 4.5:1 for normal text

**Quick Check:** Use https://webaim.org/resources/contrastchecker/

**In VS Code:** Install "Color Contrast Checker" extension

---

## Before Submitting a Pull Request

### Code Review Checklist
```
Accessibility Review Checklist:
- [ ] No new WAVE errors (run WAVE extension)
- [ ] Runs keyboard-only (Tab/Shift+Tab/Enter/Space)
- [ ] Focus indicators visible on all buttons/links
- [ ] Forms have labels (aria-label or <label>)
- [ ] Images have alt text
- [ ] Icons are aria-hidden if decorative
- [ ] Sections have aria-label
- [ ] Lists use proper role semantics
- [ ] Color contrast verified (4.5:1+)
- [ ] Tests pass: npm run test:a11y
```

### Terminal Commands
```bash
# Run accessibility tests
npm run test:a11y

# Run all tests
npm test

# Check specific file for errors
npm test -- accessibility.a11y.test.js --watch
```

---

## Common Mistakes & Fixes

### ❌ Missing ARIA Label
```jsx
// BAD
<section>
  <p>Some statistics</p>
</section>

// GOOD
<section role="region" aria-label="Monthly statistics">
  <p>Some statistics</p>
</section>
```

### ❌ Icon Without aria-hidden
```jsx
// BAD
<button>
  <Icon /> Submit
</button>

// GOOD
<button>
  <Icon aria-hidden="true" /> Submit
</button>
```

### ❌ Div Instead of Button
```jsx
// BAD
<div onClick={handler}>Click me</div>

// GOOD
<button type="button" onClick={handler}>Click me</button>
```

### ❌ Form Input Without Label
```jsx
// BAD
<input type="text" placeholder="Email" />

// GOOD
<input type="text" aria-label="Email address" />
// OR
<label>
  Email
  <input type="text" />
</label>
```

### ❌ List Without Semantics
```jsx
// BAD
<div>
  {items.map(item => <div>{item.name}</div>)}
</div>

// GOOD
<div role="list">
  {items.map(item => (
    <div key={item.id} role="listitem">{item.name}</div>
  ))}
</div>
```

### ❌ Poor Color Contrast
```jsx
// BAD
<p style={{color: '#9ca3af', background: '#ffffff'}}>
  Gray text on white (contrast: 3.2:1) ❌
</p>

// GOOD
<p style={{color: '#475569', background: '#ffffff'}}>
  Dark gray on white (contrast: 5.8:1) ✅
</p>
```

---

## Testing with Screen Readers

### Quick Test (5 minutes)
1. Open page in browser
2. Press Ctrl+Alt+N to start NVDA (Windows)
3. Navigate with arrow keys
4. Listen for announcements
5. Verify page structure is clear

### What to Listen For
- Page title announced
- Headings announced with level
- Buttons announced with purpose
- Form labels announced with inputs
- Images announced with alt text
- List items announced as list items

### Download Screen Readers
- **NVDA** (Windows, Free): https://www.nvaccess.org/
- **JAWS** (Windows, Paid): 30-day trial
- **VoiceOver** (macOS, Free): Built-in
- **TalkBack** (Android, Free): Built-in

---

## ARIA Attributes Cheat Sheet

### Common Attributes
```
aria-label="Brief label text"              → Accessible name
aria-labelledby="id-of-heading"            → Label by element ID
aria-describedby="id-of-description"       → Additional description
aria-live="polite"                         → Announce changes
aria-atomic="true"                         → Announce whole region
aria-hidden="true"                         → Hide decorative elements
aria-expanded="true/false"                 → Expandable state
aria-selected="true/false"                 → Selected state
aria-current="page"                        → Current page indicator
aria-label="Close dialog"                  → Close button label
```

### Common Roles
```
role="region"       → Generic region
role="list"         → List container
role="listitem"     → List item
role="img"          → Image/chart
role="navigation"   → Navigation
role="main"         → Main content
role="complementary"→ Sidebar/complement
role="form"         → Form container
role="search"       → Search region
role="application"  → Web application
```

---

## CSS for Accessibility

### Focus Indicators (Already in global CSS)
```css
button:focus-visible,
a:focus-visible {
  outline: 3px solid rgb(20, 184, 166);
  outline-offset: 2px;
  box-shadow: 0 0 0 4px rgba(20, 184, 166, 0.2);
}
```

### Touch Targets (Already in .btn)
```css
.btn {
  min-height: 44px;
  min-width: 44px;
}
```

### Skip to Main Content (Already in .skip-to-main)
```css
.skip-to-main {
  position: absolute;
  top: -40px;
  background: rgb(20, 184, 166);
  color: white;
}

.skip-to-main:focus-visible {
  top: 0;
}
```

### Visually Hidden Text
```css
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}
```

---

## Browser ExtensionRecommendations

Install in every browser to test during development:

1. **WAVE** - https://wave.webaim.org/
   - Click to see: errors, warnings, contrast issues
   - Best for quick checks

2. **axe DevTools** - https://www.deque.com/axe/devtools/
   - Detailed violation reports
   - Best for comprehensive testing

3. **Color Contrast Checker** - Search in extension store
   - Test any element's contrast
   - Quick color picker

4. **Lighthouse** - Built into Chrome
   - Run accessibility audit
   - Overall score

---

## Resources

### Learning
- WCAG Quick Reference: https://www.w3.org/WAI/WCAG21/quickref/
- ARIA Authoring Guide: https://www.w3.org/WAI/ARIA/apg/
- WebAIM: https://webaim.org/
- A11y Project: https://www.a11yproject.com/

### Tools
- WAVE: https://wave.webaim.org/
- axe DevTools: https://www.deque.com/axe/devtools/
- Contrast Checker: https://webaim.org/resources/contrastchecker/
- Color Oracle: https://colororacle.org/

### Testing
- Lighthouse: Built into Chrome
- Jest-axe: Already in project
- axe-core: Already integrated

---

## Need Help?

1. **Check existing components**: All dashboards have examples
2. **Run tests**: `npm run test:a11y` shows what passes/fails
3. **Use WAVE plugin**: Visually shows errors on page
4. **Read ACCESSIBILITY_IMPLEMENTATION.md**: Complete guide
5. **Ask the team**: Make accessibility a team habit

---

## Remember

> Accessibility is not a feature bolt-on. It's part of writing good HTML and CSS.

- Use semantic HTML (`<button>` not `<div>`)
- Add descriptive labels and ARIA attributes
- Test with keyboard only
- Check color contrast
- Write alt text for images

**Every feature you build should be accessible from day one.**

---

**Last Updated:** April 2026  
**Compliance Level:** WCAG 2.1 Level AA  
**Status:** ✅ Ready to Use
