## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.
## 2024-05-29 - Enhance mobile menu and accordion accessibility
**Learning:** Mobile menu buttons (hamburger toggles) and accordion submenu links often lack `aria-expanded` and `aria-controls` attributes, rendering their state changes invisible to screen reader users.
**Action:** Always ensure that toggle buttons define `aria-controls` pointing to the ID of the controlled element, and dynamically update `aria-expanded` (using explicitly stringified values like 'true' or 'false') within their respective JavaScript click handlers. Also remember to reset unselected sibling states to 'false'.
