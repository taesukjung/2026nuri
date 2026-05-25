## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.

## 2025-05-25 - Dynamic ARIA Attributes in Navigation
**Learning:** For interactive mobile menus and accordions, static ARIA attributes are insufficient. It is crucial to dynamically update `aria-expanded` and `aria-label` properties during JavaScript toggle events to accurately reflect the current state to screen readers.
**Action:** Always verify that state-dependent ARIA attributes (like `aria-expanded`) are managed dynamically within the event handlers of toggled components, and ensure unselected sibling states are correctly reset.
