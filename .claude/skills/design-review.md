---
name: design-review
description: 7-phase frontend design review covering visual quality, accessibility (WCAG 2.1 AA), responsive layout, typography, colour, spacing, and interactive states. Use for UI audits, PR reviews, or before shipping a page. Usage: /design-review
---

Perform a structured 7-phase design review of the page or component specified by the user. If no file is specified, review the currently open file or ask the user to point you at the relevant HTML/CSS.

Read all relevant files before starting the review. Do not modify any files — output only.

---

## Phase 1: Visual Hierarchy & Typography

- Is there a clear hierarchy (H1 → H2 → body → caption)?
- Are heading sizes meaningfully different (not just bold at the same size)?
- Is body font size at least 16px (or 15px minimum) for readability?
- Line height on body text: is it between 1.5–1.8?
- Line length: is body text between 55–80 characters per line at desktop?
- Are font choices distinctive and intentional, or generic defaults (Inter, Roboto, Arial)?
- Are font weights used with contrast (e.g. 300 vs 700), not just 400 vs 500?

## Phase 2: Colour & Contrast

- Does text meet WCAG 2.1 AA contrast ratios? (4.5:1 for normal text, 3:1 for large/bold text and UI components)
- Is the colour palette cohesive — a clear primary, secondary, and accent?
- Are colours defined as CSS variables? Are they applied consistently?
- Is there a clear visual separation between sections (not just whitespace)?
- Does the design avoid the generic purple-gradient-on-white AI default aesthetic?

## Phase 3: Spacing & Layout

- Is spacing consistent — does it follow a scale (e.g. 4px, 8px, 16px, 24px, 32px, 48px)?
- Are there any elements that feel cramped or have inconsistent padding?
- Does the layout have clear structure (grid or flex)? Are alignment points consistent?
- Is negative space used deliberately, or does the page feel cluttered?
- Are section separations clear without being heavy-handed?

## Phase 4: Interactive States

- Do all links, buttons, and inputs have visible `:hover` states?
- Do all interactive elements have `:focus` or `:focus-visible` styles (not `outline: none` with no replacement)?
- Do buttons have `:active` states (visual feedback on press)?
- Are disabled states styled and clearly distinguishable from enabled?
- Do form inputs show `:focus` ring or equivalent affordance?

## Phase 5: Accessibility

- Do all images have descriptive `alt` text (or `alt=""` if decorative)?
- Are all form inputs labelled (via `<label>`, `aria-label`, or `aria-labelledby`)?
- Is heading hierarchy logical (no skipped levels)?
- Are interactive elements keyboard-navigable?
- Is the `<html>` element's `lang` attribute set?
- Are there any `aria-hidden="true"` attributes on focusable elements?
- Does the page have landmark regions (`<main>`, `<nav>`, `<header>`, `<footer>`)?

## Phase 6: Responsive Behaviour

- Does the layout work at 375px (mobile), 768px (tablet), and 1280px+ (desktop)?
- Is there any horizontal scrollbar at mobile widths?
- Are touch targets at least 44×44px on mobile?
- Does text remain readable at mobile sizes (not shrinking below 14px)?
- Does navigation collapse gracefully on small screens?
- Are images responsive (not overflowing their containers)?

## Phase 7: Motion & Polish

- Are animations subtle and purposeful — not distracting or excessive?
- Is there a `prefers-reduced-motion` media query that disables or reduces animations?
- Do page load animations feel intentional (staggered reveals > everything bouncing in at once)?
- Are hover transitions smooth (100–300ms ease)?
- Does the page feel "complete" — or are there rough edges, missing states, or placeholder content?

---

## Output format

```
## Design Review: [page or file name]

### Phase 1: Visual Hierarchy & Typography
✅ Pass / ⚠️ Issue / ❌ Fail — [brief note for each check]

### Phase 2: Colour & Contrast
...

### Phase 3: Spacing & Layout
...

### Phase 4: Interactive States
...

### Phase 5: Accessibility
...

### Phase 6: Responsive Behaviour
...

### Phase 7: Motion & Polish
...

---

## Summary

### ❌ Failures (fix before shipping)
- [specific issue + fix recommendation]

### ⚠️ Issues (should fix)
- [specific issue + fix recommendation]

### ✅ Strengths
- [things done well, worth keeping]
```

Be specific — flag exact elements, classes, or line numbers where possible. Do not pad the report with generic praise.
