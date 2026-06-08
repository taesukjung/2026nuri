## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.
## 2024-06-08 - Mobile Navigation Accessibility
**Learning:** Mobile menu buttons and accordion submenus often lack ARIA attributes for screen readers, making it difficult for visually impaired users to understand state changes. Dynamically updating `aria-expanded` and linking `aria-controls` improves accessibility for dynamic components.
**Action:** Always include `aria-expanded` and `aria-controls` for toggleable UI elements like mobile menus and accordions. Update the `aria-expanded` state dynamically in event handlers using explicitly stringified 'true' or 'false' values.
