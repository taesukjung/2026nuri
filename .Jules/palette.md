## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.
## 2024-07-04 - Mobile Navigation Accessibility
**Learning:** The mobile navigation toggles and submenu accordions lacked ARIA attributes (`aria-expanded`, `aria-controls`, `role="button"`), making their state invisible to screen readers. Furthermore, this logic was duplicated across `public/js/main.js` and `public/js/sub.js`.
**Action:** Add `aria-expanded` and `aria-controls` to the toggle buttons and dynamically update `aria-expanded` via the click and resize event handlers in both JS files.
