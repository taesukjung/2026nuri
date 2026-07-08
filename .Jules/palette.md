## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.
## 2024-07-08 - Explicit ARIA Stringification in Duplicated jQuery
**Learning:** In legacy applications with duplicated client-side jQuery logic across files (e.g., `main.js` and `sub.js`), mobile menu buttons and accordion submenu links need `aria-expanded` and `aria-controls` attributes that are explicitly stringified (`isActive ? 'true' : 'false'`) and dynamically updated in all identical files. Mismatched or omitted accessibility states can easily desync across duplicated UI scripts.
**Action:** When updating accessibility states on elements governed by duplicated jQuery files, ensure the ARIA strings are explicitly set in all mirrored JS files to prevent state desync.
