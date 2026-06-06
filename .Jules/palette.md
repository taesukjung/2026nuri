## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.
## 2024-06-06 - Add ARIA attributes to mobile menu and accordions
**Learning:** Mobile menu buttons and accordion submenu links in this application lacked explicit accessibility states (`aria-expanded` and `aria-controls`), which hindered keyboard and screen reader usability. Maintaining synchronized ARIA states across mobile menu toggles and dynamic resizing is critical.
**Action:** Always ensure interactive elements that control visibility of other elements include `aria-expanded` and `aria-controls`. Dynamically update `aria-expanded` using explicit string values (`'true'` or `'false'`) when handling user interactions and resize events.
