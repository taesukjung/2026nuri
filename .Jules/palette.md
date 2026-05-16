## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.

## 2024-05-16 - Mobile Navigation Menu & Accordion Accessibility
**Learning:** The mobile navigation menu toggle button and submenu accordion links lacked the required `aria-expanded` and `aria-controls` attributes, rendering the active/inactive state opaque to screen reader users.
**Action:** Always add `aria-expanded="false"` and unique `aria-controls="id"` attributes to mobile menu toggle buttons and accordion-style sub-menus. Dynamically update the `aria-expanded` state to "true" when opened and "false" when closed using jQuery.
