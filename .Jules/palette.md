## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.

## 2026-02-10 - Mobile Navigation Accessibility
**Learning:** The mobile navigation menu toggle and submenu accordions lacked `aria-expanded` and `aria-controls` attributes, making it difficult for screen reader users to understand the state of the collapsible menus.
**Action:** Always include explicit `aria-expanded` and `aria-controls` attributes on toggle buttons/links for menus and accordions, and dynamically update `aria-expanded` with string values (`'true'` or `'false'`) in the corresponding JavaScript event handlers.
