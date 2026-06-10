## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.

## 2024-05-24 - Mobile Menu Accessibility
**Learning:** Dynamic mobile menus toggling classes for expansion state leave screen readers unaware of the current UI state.
**Action:** Add `aria-expanded` and `aria-controls` to toggles and submenus, and ensure JS logic updates these ARIA attributes dynamically (`isActive ? 'true' : 'false'`) across all relevant events (click, resize, external click).
