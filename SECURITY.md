# Security Policy & Defense-in-Depth Architecture

## Supported Scope
This repository (`skupriienko/skupriienko.github.io`) hosts a 100% static, zero-backend, zero-cookie engineering showcase and client-side AI protocol lab at **https://skupriienko.github.io/**.

## Defense-in-Depth Controls
1. **Strict Content Security Policy (CSP):**
   - `default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self'; connect-src 'self' https://api.github.com; manifest-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'; worker-src 'none'; upgrade-insecure-requests;`
   - W3C Trusted Types enforcement: `require-trusted-types-for 'script'; trusted-types goog#html;` (blocks raw DOM-XSS string sinks while permitting Chrome's built-in `goog#html` policy).
2. **Zero DOM-XSS & Zero CSSOM Mutations:**
   - All client-side rendering uses `document.createElement`, `textContent`, `replaceChildren`, and URL scheme allowlisting (`https:` / `http:` / `#` / `/`).
   - Zero `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval`, inline `<style>`, `style=""` attributes, or `on*` event handlers.
3. **Subresource Integrity (SRI) & Self-Hosted Assets:**
   - Consolidated `styles.css` and `app.min.js` are pinned with `SHA-384` `integrity` digests and `crossorigin="anonymous"`.
   - All `.woff2` fonts are self-hosted in `assets/fonts/` with zero external font/CDN requests.
4. **Input & Fetch Perimeter Bounds:**
   - Every `<input>` and `<textarea>` enforces strict `maxlength` bounds and JS-side `.slice()` caps to prevent main-thread DoS/ReDoS.
   - Live GitHub telemetry fetches use `credentials: "omit"`, `referrerPolicy: "no-referrer"`, an 8-second `AbortController` timeout, strict slug regexes (`^[A-Za-z0-9._-]{1,80}$`), and URL prefix allowlisting.
5. **Supply-Chain CI Gate:**
   - `.github/workflows/security-gate.yml` pins GitHub Actions to immutable 40-character commit SHAs with `persist-credentials: false`, `contents: read` least-privilege permissions, and automated static verification on every push/PR.
6. **Zero PII, Zero Secrets & Zero Cookies:**
   - No cookies, no third-party analytics, no credentials, and no private keys (only public `Ed25519` JWKS parameters in `/.well-known/http-message-signatures-directory`).

## Reporting a Vulnerability
If you discover a security issue in this repository or site, please report it privately via GitHub Private Vulnerability Reporting:
- https://github.com/skupriienko/skupriienko.github.io/security/advisories/new
- See also RFC 9116: https://skupriienko.github.io/.well-known/security.txt
