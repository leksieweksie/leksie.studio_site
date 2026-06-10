---
name: security-audit
description: Deep security review of frontend code. Checks for XSS, injection, exposed secrets, insecure dependencies, unsafe HTML rendering, and authentication issues. More thorough than a standard code review. Usage: /security-audit
---

Perform a thorough security audit of the file or files specified by the user. If no file is specified, audit the currently open file. Read all relevant files before reporting. Do not modify anything — output only.

---

## What to check

### XSS (Cross-Site Scripting)
- `innerHTML`, `outerHTML`, or `document.write()` used with any user-controlled or external data
- React's `dangerouslySetInnerHTML` — is the value sanitised before use?
- Template literals injected into HTML strings without escaping
- URL parameters or query strings rendered directly into the DOM
- `eval()`, `new Function()`, or `setTimeout(string)` — any dynamic code execution
- SVG or HTML loaded from external sources without sanitisation

### Injection
- SQL queries constructed with string concatenation instead of parameterised queries
- Shell commands constructed from user input
- Path traversal: user-controlled input used in file paths without normalisation
- GraphQL queries constructed with string interpolation

### Exposed Secrets
- API keys, tokens, passwords, or private keys hardcoded in source files
- `.env` variables referenced in client-side bundle (will be exposed in browser)
- Comments containing credentials, internal URLs, or sensitive system info
- Auth tokens stored in `localStorage` (prefer `httpOnly` cookies)
- Private keys or secrets committed in config files

### Insecure Data Handling
- Sensitive data logged to `console.log` (credentials, PII, tokens)
- User PII stored in `localStorage` or `sessionStorage` without encryption
- Sensitive data in URL query parameters (appears in logs, referrer headers)
- Unvalidated or unsanitised user input passed to third-party libraries

### Authentication & Authorisation
- JWT tokens decoded client-side without server verification
- Auth checks implemented only on the frontend (no server-side enforcement)
- Predictable or weak session identifiers
- Missing CSRF protection on state-changing requests
- Open redirects: `window.location = userInput` without validation

### Dependencies
- `require()` or `import` of packages known to have critical CVEs (check against common known-bad patterns)
- Dynamic `require()` with user-controlled input
- Outdated or abandoned packages used for security-sensitive operations (auth, crypto)
- `npm install` scripts that could execute arbitrary code

### HTTP & Network
- HTTP endpoints used instead of HTTPS for any data submission
- Cookies set without `Secure`, `HttpOnly`, or `SameSite` attributes (if visible in code)
- CORS misconfiguration: `Access-Control-Allow-Origin: *` on authenticated endpoints
- Sensitive data sent in GET request parameters

### Content Security Policy
- Missing or overly permissive `Content-Security-Policy` header/meta tag
- `unsafe-inline` or `unsafe-eval` in CSP directives
- External script sources not explicitly whitelisted

---

## Output format

Do not modify any files.

```
## Security Audit: filename.ext

### 🔴 Critical (exploitable vulnerabilities)
**[line N] Issue title**
Code: `relevant snippet`
Risk: what an attacker could do if this is exploited.
Fix: concrete remediation step.

---

### 🟠 High (significant risk, should fix before shipping)
...

### 🟡 Medium (risk exists but requires specific conditions)
...

### 💡 Hardening (not a vulnerability, but improves security posture)
...

---

### Summary
| Severity | Count |
|---|---|
| 🔴 Critical | N |
| 🟠 High | N |
| 🟡 Medium | N |
| 💡 Hardening | N |
| **Total** | **N** |
```

- Be precise — include exact line numbers and code snippets.
- Do not flag theoretical risks without a realistic attack path.
- For each Critical or High finding, explain the attack scenario in one sentence.
