## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.
## 2026-02-10 - Mobile Menu Accessibility
**Learning:** Mobile menu buttons (e.g., hamburger toggles) and accordion submenu links need `aria-expanded` and `aria-controls` attributes for screen readers to understand their state and relationship.
**Action:** Added `aria-expanded="false"` and `aria-controls="[id]"` attributes to menu toggle buttons and dynamically update the `aria-expanded` state via JavaScript (`main.js`, `sub.js`) when toggled.
