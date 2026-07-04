## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.
## 2026-02-14 - Mobile Navigation Menu Accessibility
**Learning:** The mobile navigation menu and accordion submenus lacked ARIA attributes (`aria-expanded` and `aria-controls`), making it impossible for screen reader users to know if a menu item had a submenu or if it was currently expanded or collapsed.
**Action:** Added `role="button"`, `aria-expanded`, and `aria-controls` to the toggle links/buttons, and dynamically updated `aria-expanded` values within the jQuery click event handlers in both `main.js` and `sub.js` to accurately reflect the state changes.
