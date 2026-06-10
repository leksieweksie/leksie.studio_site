---
name: front-a11y
description: Audit or fix accessibility issues (WCAG 2.1 AA) in HTML, React (JSX/TSX), Vue, Svelte, or Astro files. Checks images, ARIA, keyboard navigation, forms, and semantic HTML. Usage: /front-a11y [fix]
argument-hint: "[fix]"
---

Audit or fix accessibility issues in the file that is currently open or explicitly mentioned by the user.

- Default (no arguments): **Audit mode** — analyse the file and produce a structured report of all accessibility issues found.
- If `$ARGUMENTS` contains `fix`: **Fix mode** — apply all automatically-fixable issues directly to the file, then report what was fixed and what requires manual attention.

Read the entire file before reporting. Collect all issues first.

## Accessibility rules (WCAG 2.1 AA)

### 🔴 Critical (failures that block users entirely)
- **Missing alt text**: `<img>` without `alt` attribute. Decorative images need `alt=""`. Meaningful images need descriptive alt text.
- **Form inputs without labels**: Every `<input>`, `<select>`, `<textarea>` must have an associated `<label>` (via `for`/`id`, `aria-label`, or `aria-labelledby`).
- **Keyboard traps**: Focus must never be trapped inside a component with no way out.
- **Missing focusable elements**: Interactive elements (buttons, links, custom controls) must be reachable by keyboard.
- **Non-button/link interactive elements**: Clickable `<div>` or `<span>` with no `role`, no `tabindex`, no keyboard handler.
- **Missing page language**: `<html>` must have a `lang` attribute.
- **Empty link text**: `<a>` with no text content and no `aria-label`.
- **Empty button text**: `<button>` with no text and no `aria-label`.

### 🟠 Major (significant barriers for many users)
- **Poor colour contrast**: Text colour vs background should meet 4.5:1 (normal text) or 3:1 (large text / UI components). Flag obvious failures.
- **Missing focus styles**: `:focus` or `:focus-visible` must not be set to `outline: none` without a replacement.
- **ARIA misuse**: `aria-hidden="true"` on focusable elements; invalid ARIA roles; `role="button"` without keyboard handlers; `aria-labelledby` referencing a non-existent id.
- **Heading hierarchy skipped**: e.g. jumping from `<h1>` to `<h3>` with no `<h2>`.
- **Missing skip link**: Long pages should have a "skip to main content" link as the first focusable element.
- **Icon buttons without accessible names**: `<button><svg>...</svg></button>` with no text or `aria-label`.
- **Missing error identification**: Form validation errors must be programmatically associated with their input (via `aria-describedby` or `aria-errormessage`).

### 🟡 Minor (reduced experience but not a blocker)
- **Missing `<main>` landmark**: Page should have a `<main>` element.
- **Missing `<nav>` landmark**: Navigation regions should use `<nav>`.
- **Redundant `alt` text**: `alt="image of..."` — describe what it shows, not that it's an image.
- **Positive tabindex**: `tabindex` values > 0 disrupt natural tab order.
- **Missing `autocomplete`**: Login/registration forms should use appropriate `autocomplete` values.
- **`title` attribute as sole label**: `title` is not reliably exposed to all assistive technologies.
- **Placeholder as label**: `placeholder` disappears on input and must not be the only label.
- **Viewport meta disabling zoom**: `user-scalable=no` or `maximum-scale=1` prevents users from zooming.

## Audit mode output

Do not modify the file. Output:

```
## Accessibility Audit: filename.ext

### 🔴 Critical
**[line N] Short issue title**
Element: `<img src="hero.jpg">`
Problem: The `alt` attribute is missing.
Fix: Add `alt="[description]"` for meaningful images, or `alt=""` for decorative ones.

---

### 🟠 Major
...

### 🟡 Minor
...

---

### Summary
| Severity | Count |
|---|---|
| 🔴 Critical | N |
| 🟠 Major | N |
| 🟡 Minor | N |
| **Total** | **N** |
```

Omit severity sections that have no issues.

## Fix mode output

Apply all automatically-fixable issues directly to the file:
- Adding missing `alt=""` to decorative images
- Adding `aria-label` to icon-only buttons where the intent is clear
- Adding `lang="en"` to `<html>` if missing and language is clearly English
- Removing `outline: none` on focus styles when no replacement is present
- Adding `tabindex="0"` and `role="button"` to clickable divs/spans
- Fixing `aria-hidden="true"` on focusable elements by moving it to a wrapper

Output the complete corrected file (do not truncate), then a Fix Report:

```
## Fix Report: filename.ext

### ✅ Fixed
- [line N] Short description of applied fix

### ⚠️ Requires manual attention
- [line N] Short description + suggested action
```
