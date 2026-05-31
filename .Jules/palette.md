## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.
## 2024-05-31 - Add ARIA expanded attributes to mobile menu and accordions
**Learning:** Ensuring dynamic `aria-expanded` attributes are updated in jQuery event handlers is essential for conveying the state of mobile menus and accordions to screen readers. Unselected siblings must explicitly be set to 'false'.
**Action:** Always include `aria-expanded` toggling logic within the JavaScript event handlers for collapsible components, and ensure default static HTML has correct initial states.
