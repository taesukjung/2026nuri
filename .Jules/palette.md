## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.
## 2026-02-11 - Mobile Menu & Accordion Navigation Accessibility
**Learning:** The mobile menu toggle and its accordion submenus lacked ARIA state and control attributes, leaving screen reader users without context about whether sections were expanded or which elements they controlled.
**Action:** Always add `aria-expanded` (dynamically updated via JS with boolean-like strings 'true'/'false') and `aria-controls` (linking to specific section IDs) to collapsible UI elements like hamburger menus and accordions. Make sure to reset sibling attributes when opening an accordion.
