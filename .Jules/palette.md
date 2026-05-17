## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.
## 2026-02-10 - Mobile Menu and Accordion Accessibility
**Learning:** The mobile menu toggle and submenu links lacked `aria-expanded` and `aria-controls` attributes, rendering their state invisible to screen readers.
**Action:** Always pair interactive toggle buttons/links with `aria-expanded` (toggled dynamically via JS) and `aria-controls` to improve keyboard navigation and screen reader support.
