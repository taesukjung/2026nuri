## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.

## 2024-05-10 - GNB Mobile Menu and Accordion Accessibility
**Learning:** Mobile menu buttons (hamburger) and accordion submenu toggle links lacked `aria-expanded` and `aria-controls` attributes, preventing screen readers from correctly conveying their state and the associated content panels.
**Action:** Add `aria-expanded="false"` and `aria-controls="panel-id"` to toggle elements, and dynamically update `aria-expanded` via JavaScript when expanding/collapsing. Apply this pattern to any custom dropdowns or accordions.
