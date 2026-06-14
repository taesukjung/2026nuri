## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.
## 2024-06-14 - Navigation Menu Accessibility States
**Learning:** The mobile navigation menu toggle and accordion submenus lacked dynamic `aria-expanded` and `aria-controls` attributes, meaning screen reader users had no context on what the buttons controlled or their current state. The logic was duplicated across `main.js` and `sub.js`.
**Action:** Implemented `aria-expanded` and `aria-controls` in `nav.html` and added dynamic state toggling (stringified 'true'/'false') to both `public/js/main.js` and `public/js/sub.js` to ensure consistent accessibility across all views.
