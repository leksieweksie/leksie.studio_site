---
name: front-review
description: Review a JS, TS, React (JSX/TSX), CSS, Sass, HTML, Vue, Svelte, or Astro file for code quality, potential bugs, performance, and maintainability. Issues grouped by severity. Usage: /front-review [strict]
argument-hint: "[strict]"
---

Review the file that is currently open or explicitly mentioned by the user.

- Default (no arguments): **Standard mode** — balanced review flagging clear issues and actionable suggestions.
- If `$ARGUMENTS` contains `strict`: **Strict mode** — tightened thresholds on quality, complexity, and performance rules.

Read the entire target file before reporting. Collect all issues first, then output the report.

## What to check

### Universal rules (all file types)
- **Logic errors**: off-by-one errors, wrong conditions, unreachable code, missing edge cases
- **Security**: XSS vectors, unescaped user input rendered as HTML, hardcoded secrets or tokens, insecure use of `eval` or `innerHTML`
- **Performance**: unnecessary re-renders, unbounded loops, large synchronous operations blocking the main thread, missing memoisation where obvious
- **Maintainability**: functions over 50 lines, deeply nested logic (>3 levels), magic numbers, duplicated code blocks
- **Dead code**: unused variables, imports, functions, CSS classes

### HTML-specific
- Missing or empty `alt` attributes on images
- Non-semantic elements used where semantic ones exist (`<div>` as a button, missing `<nav>`, `<main>`, `<header>`)
- Broken or self-closing tags, invalid nesting
- Missing `lang` on `<html>`, missing `<title>`, missing viewport meta
- Inline event handlers (`onclick=`, `onload=`)

### CSS/Sass-specific
- Overly specific selectors (specificity wars)
- Magic numbers for spacing/sizing that should be variables
- Vendor prefixes that are no longer needed
- `!important` overuse
- Styles that will cause layout shift or reflow on interaction
- Missing `focus` states on interactive elements

### JS/TS-specific
- Missing error handling on async/await or promises
- `var` usage (prefer `const`/`let`)
- Mutating function arguments or shared state unexpectedly
- Missing TypeScript types where inferred as `any`
- Memory leaks (event listeners not cleaned up, intervals not cleared)

### React-specific
- Missing `key` props on list items
- State updates inside render
- useEffect with missing or incorrect dependencies
- Direct DOM manipulation bypassing React
- Props drilling that could use context

## Output format

Do not modify the file. Output a structured review report:

```
## Code Review: filename.ext
> **Strict mode** *(include only when strict is active)*

### 🔴 Critical
**[line N] Short issue title**
Code: `relevant snippet`
Problem: clear explanation of what is wrong and why it matters.
Fix: concrete suggestion to resolve it.

---

### 🟠 Important
...

### 🟡 Minor
...

### 💡 Suggestion
...

---

### Summary
| Severity | Count |
|---|---|
| 🔴 Critical | N |
| 🟠 Important | N |
| 🟡 Minor | N |
| 💡 Suggestion | N |
| **Total** | **N** |
```

- Group issues by severity: Critical → Important → Minor → Suggestion.
- Omit severity sections that have no issues.
- Focus on impactful issues — do not flag every minor stylistic preference.
- Each issue must include a line reference, a code snippet, a clear problem statement, and a concrete fix.
- In strict mode, also flag complexity, naming inconsistency, and marginal performance issues.
