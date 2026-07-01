## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.

## 2025-02-12 - Mobile Navigation Accessibility Attributes
**Learning:** The mobile menu button and accordion submenu links (`.nav-link`) lack `aria-expanded` and `aria-controls` attributes, which are crucial for screen reader users to understand navigation structure and states. The state toggling was only done visually via CSS classes without ARIA property updates.
**Action:** Added `aria-expanded`, `aria-controls`, and `role="button"` attributes to these elements, and implemented dynamic JavaScript updates for the `aria-expanded` state during open/close interactions across `main.js` and `sub.js`.
