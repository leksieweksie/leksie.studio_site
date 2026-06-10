---
name: front-refactor
description: Refactor a JS, TS, React (JSX/TSX), CSS, Sass, Vue, Svelte, or Astro file — dead code removal, naming improvements, logic simplification, and modern syntax — without changing behavior. Usage: /front-refactor [apply]
argument-hint: "[apply]"
---

Refactor the file that is currently open or explicitly mentioned by the user.

- Default (no arguments): **Preview mode** — analyse the file and output a structured diff showing all proposed changes. Do not modify the file.
- If `$ARGUMENTS` contains `apply`: **Apply mode** — apply all refactoring changes and rewrite the file.

Read the entire file before producing output. Collect all applicable refactoring opportunities first.

**Core constraint**: Never apply a change that could alter observable behaviour. If a change is ambiguous, list it under Notes rather than applying it.

## Refactoring categories

### DEAD — Dead Code Removal
- Unused variables, functions, imports, CSS classes
- Code after a `return` statement
- Conditions that are always true or always false
- Commented-out code blocks (flag, do not auto-remove — may be intentional)

### NAMING — Naming Improvements
- Single-letter variable names outside of loop counters (`i`, `j`) or math
- Boolean variables not prefixed with `is`, `has`, `can`, `should`
- Functions named without a verb (`userData` → `getUserData`)
- Abbreviations that obscure meaning (`btn` → `button`, `cfg` → `config`)
- Inconsistent casing within the same file

### SIMPLIFY — Logic Simplification
- Nested `if`/`else` that can be flattened with early returns
- Ternary expressions longer than ~80 chars (split into `if`/`else`)
- `if (condition) return true; else return false;` → `return condition`
- Manual array operations replaceable with `.map`, `.filter`, `.find`, `.some`
- String concatenation replaceable with template literals
- Repetitive code blocks that can be extracted into a shared function

### MODERN — Syntax Modernisation (JS/TS)
- `var` → `const` or `let`
- `function` declarations that can be arrow functions (where `this` is not used)
- `.then()/.catch()` chains that can be `async/await`
- `Object.assign({}, obj)` → spread syntax `{ ...obj }`
- String `.indexOf()` → `.includes()` for existence checks
- `arguments` object → rest parameters `...args`

### MODERN — Syntax Modernisation (CSS)
- Vendor prefixes no longer required (`-webkit-`, `-moz-` for modern properties)
- `px` values that should be `rem` for scalability (flag only, do not auto-apply)
- Repeated values that should be CSS custom properties
- `float`-based layouts that could be `flexbox` or `grid` (flag only)

## Preview mode output

Do not modify the file.

```
## Refactoring Preview: filename.ext

### DEAD: Dead Code Removal
**[line N] Short description**
Before: `code snippet`
After:  `code snippet`
Reason: one sentence explaining why this change is safe.

---

### NAMING: Naming Improvements
...

### SIMPLIFY: Logic Simplification
...

### MODERN: Syntax Modernisation
...

---

### Summary
| Category | Changes |
|---|---|
| DEAD | N |
| NAMING | N |
| SIMPLIFY | N |
| MODERN | N |
| **Total** | **N** |

> Run `/front-refactor apply` to apply all changes.
```

- Group changes by category: DEAD → NAMING → SIMPLIFY → MODERN.
- Omit category sections with no changes.
- Each change must include a line reference, a before/after snippet, and a one-sentence reason.
- If no changes are found, say so explicitly.

## Apply mode output

Rewrite the entire file with all changes applied, then output a short apply report:

```
## Refactoring Applied: filename.ext

### Changes made
| Category | Changes |
|---|---|
| DEAD | N |
| NAMING | N |
| SIMPLIFY | N |
| MODERN | N |
| **Total** | **N** |

### Notes
- [any change skipped because it was ambiguous or spans multiple files]
```
