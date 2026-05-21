## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.
## 2024-05-21 - Add ARIA attributes to mobile menu button and submenu links
**Learning:** Mobile menu buttons and accordion submenu links need to include `aria-expanded` and `aria-controls` attributes, dynamically updated via JS to reflect their current state. This provides crucial context for screen reader users navigating complex, responsive menus.
**Action:** Ensure dynamic JS event handlers (like toggle logic) update `aria-expanded` appropriately when adding ARIA attributes to navigational components.
