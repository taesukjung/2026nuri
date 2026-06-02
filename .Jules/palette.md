## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.

## 2026-02-12 - ARIA Expanded State on Mobile Navigation
**Learning:** Mobile menu buttons and accordion submenus lacked `aria-expanded` and `aria-controls` attributes, and their state was not dynamically updated in JS. This makes it impossible for screen readers to know if a menu is open or what it controls.
**Action:** Always add `aria-expanded="false"` and `aria-controls` to toggle buttons/links, and dynamically update `aria-expanded` to 'true'/'false' in JS event handlers.
