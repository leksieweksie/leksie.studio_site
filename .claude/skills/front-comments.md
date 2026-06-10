---
name: front-comments
description: Add structured comments to a JS, TS, React (JSX/TSX), CSS, Sass, HTML, Vue, Svelte, or Astro file. Level 1 adds structure comments only; Full adds Level 1 plus inline comments on every block. Usage: /front-comments [full] [lang:fr|es|de]
argument-hint: "[full] [lang:fr]"
---

Add structured comments to the file that is currently open or explicitly mentioned by the user.

- Default (no arguments): **Level 1** — section headers and file-level JSDoc only.
- If `$ARGUMENTS` contains `full`: **Full** — Level 1 plus inline comments explaining every significant block.
- Language: detect from `$ARGUMENTS` — `lang:fr` = French, `lang:es` = Spanish, `lang:de` = German, default = English.

## Step 1: Handle existing comments

Before adding anything:
1. Read all existing comments.
2. Identify which contain non-obvious info: business rules, browser workarounds, architectural decisions, "why" explanations, ticket references.
3. Remove all existing comments from the working copy.
4. Apply the new structured commenting rules below.
5. Reintegrate the valuable content from step 2 into the appropriate new structured blocks — do not lose it.

Goal: a clean, consistent structure where no useful information is lost.

## Step 2: Commenting rules by file type

### JS / TS / JSX / TSX

**File header** (always):
```js
/**
 * @file filename.js
 * @description One sentence describing what this file does.
 */
```

**Functions and methods** (always):
```js
/**
 * Short description of what the function does.
 * @param {type} paramName - Description.
 * @returns {type} Description.
 */
```

**Level 1 section dividers** (always, before logical groups):
```js
// ─── Section Name ────────────────────────────────────────────────────────────
```

**Full mode — inline comments** (only in full mode):
- Above each significant statement: a `//` comment explaining the *why*, not the *what*.
- Skip trivial lines (`const x = 1`, simple assignments) unless the value is non-obvious.
- Do not comment every line — only where intent or context is unclear from the code itself.

### CSS / Sass / SCSS

**File header** (always):
```css
/**
 * filename.css
 * Description: one sentence about what this stylesheet covers.
 */
```

**Section dividers** (always):
```css
/* ─── Section Name ─────────────────────────────────────────────────────────── */
```

**Full mode — property group labels**:
```css
/* Layout */
display: flex;
align-items: center;

/* Typography */
font-size: 1rem;
```

### HTML

**File header comment** (always):
```html
<!-- filename.html | One sentence description -->
```

**Section comments** (always, before major structural blocks):
```html
<!-- ── Header ──────────────────────────────────────────────────── -->
<header>...</header>

<!-- ── Main Content ─────────────────────────────────────────────── -->
<main>...</main>
```

**Full mode — component comments**: A short comment above each meaningful component or pattern explaining its purpose.

### Vue / Svelte / Astro

Follow the JS rules for `<script>` blocks and the CSS rules for `<style>` blocks. Add HTML section comments inside the template/markup block.

---

## Output rules

- Output the **entire file** with comments added — do not truncate.
- Do not modify any existing code. Only add comments.
- Preserve all original formatting, indentation, and blank lines.
- Write comments in the language detected from `$ARGUMENTS` (default: English).
- Use `/** */` style for JSDoc blocks. Use `//` for section dividers and inline comments in JS/TS.
- Use `/* */` for all CSS comments.
