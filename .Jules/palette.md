## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.

## 2026-02-13 - Mobile Menu Accessibility
**Learning:** The mobile navigation menu components lacked `aria-expanded` and `aria-controls` attributes, which are essential for communicating the state of accordion and menu buttons to screen readers.
**Action:** Added `aria-expanded` and `aria-controls` to the `.mobile-menu-btn` and `.nav-link` elements in the layout, and updated their JavaScript click handlers to correctly toggle the `aria-expanded` state.
