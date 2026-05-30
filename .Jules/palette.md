## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.
## 2026-02-10 - Mobile Menu Accessibility
**Learning:** Mobile menu buttons and accordion submenu links were missing aria-expanded and aria-controls attributes, which are critical for screen readers to understand the expanded/collapsed state and what elements they control.
**Action:** Add aria-expanded and aria-controls to the toggle buttons/links, and dynamically update aria-expanded state using explicit string values ('true' / 'false') within the JavaScript event handlers. Also set unselected sibling elements to 'false'.
