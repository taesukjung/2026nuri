## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.
## 2024-07-03 - Mobile Menu Accordion Accessibility
**Learning:** The mobile navigation menu lacked ARIA roles and state indicators (`aria-expanded`, `aria-controls`), making it difficult for screen readers to understand the interactive nature of the menu button and submenu toggles.
**Action:** Add `aria-expanded` and `aria-controls` to the mobile menu toggle and submenu links, dynamically updating their state via JavaScript when toggled.
