## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.
## 2024-05-28 - Accessible Navigation Menus
**Learning:** Mobile hamburger toggles and accordion submenu links must include `aria-expanded` and `aria-controls` to be accessible to screen readers, and the state must be updated correctly via JS when unselected siblings close.
**Action:** Ensure `aria-expanded` dynamically toggles to `'true'` or `'false'` strings in JS event handlers, and always sync state on sibling elements.
