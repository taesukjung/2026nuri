## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.
## 2024-06-17 - Update ARIA states dynamically across duplicated scripts
**Learning:** Client-side logic for the mobile menu toggle and submenus are duplicated across `public/js/main.js` and `public/js/sub.js`. When adding dynamic ARIA attributes (like `aria-expanded` and `aria-controls`), it's essential to modify all instances to maintain accessibility and consistency across pages.
**Action:** When working on UX/a11y improvements that touch JavaScript interactivity in this repository, always grep for the interaction class or id (e.g. `mobile-menu-btn` or `.gnb`) across the `public/js` directory to identify and update all duplicated event handlers.
