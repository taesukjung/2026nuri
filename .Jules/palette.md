## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.

## 2024-05-15 - ARIA Expanded Attributes for Mobile Nav
**Learning:** The mobile navigation toggles (`.mobile-menu-btn` and accordion `.nav-link`s) lack `aria-expanded` properties that correctly correspond to the visual menu states. Since logic is duplicated across `public/js/main.js` and `public/js/sub.js`, any stateful accessibility attribute logic must be identically applied to both files, taking care to also reset sibling elements to `'false'`.
**Action:** Added proper stringified `'true'` or `'false'` `aria-expanded` and `aria-controls` updates inside the relevant click event listeners, explicitly setting states. In future updates, ensuring ARIA state sync across duplicated JS files will be critical for a consistent screen reader experience.
