## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.
## 2024-06-04 - Mobile Menu & Accordion Accessibility
**Learning:** Mobile menu buttons and accordion submenu toggles lacked `aria-expanded` and `aria-controls` attributes, making their state (open/closed) opaque to screen readers.
**Action:** Add `aria-expanded="false"` and `aria-controls` attributes in HTML, and ensure the JavaScript click handlers dynamically toggle these attributes to stringified `'true'` or `'false'`. Ensure sibling states are also correctly reset to `'false'`. Apply this consistently across all duplicate scripts (`main.js` and `sub.js`).
