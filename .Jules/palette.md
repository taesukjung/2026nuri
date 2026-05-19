## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.

## 2024-05-24 - Mobile Menu Accessibility
**Learning:** Mobile hamburger toggles and accordion submenus frequently lacked `aria-expanded` and `aria-controls` attributes, rendering their state changes opaque to screen readers.
**Action:** Always ensure `aria-expanded` is dynamically toggled (true/false) within JavaScript event handlers (like in `main.js` and `sub.js`) alongside visual class changes (`.active`).
