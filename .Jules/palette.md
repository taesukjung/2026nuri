## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.
## 2024-05-20 - Add ARIA expanded attributes to mobile menu and submenus
**Learning:** Mobile menu buttons and accordion submenu links require `aria-expanded` and `aria-controls` attributes that are dynamically updated via JavaScript to support screen reader users effectively.
**Action:** When implementing mobile menus or accordions, ensure both the HTML structure includes initial `aria-` states and the JavaScript event handlers correctly toggle `aria-expanded` between `true` and `false`.
