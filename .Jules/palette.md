## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.
## 2024-06-03 - Dynamic ARIA State Duplication

**Learning:** This repository utilizes duplicated client-side navigation logic for mobile menus and submenus across two different files (`public/js/main.js` and `public/js/sub.js`). Adding accessibility attributes (like `aria-expanded` and `aria-controls`) to the HTML components requires updating the JavaScript event listeners in both files simultaneously. Overlooking one file will lead to an inconsistent accessibility experience where screen readers announce state changes on the landing page but not on internal sub-pages.
**Action:** When implementing UX/a11y changes to core navigation or globally shared components, always search the codebase (e.g., using `grep`) to verify if the event handling logic is centralized or duplicated across multiple `.js` files, and replicate updates accordingly.
