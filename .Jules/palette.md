## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.

## 2025-01-20 - Ensure Dynamic ARIA State for Mobile Navigation Accordions
**Learning:** Mobile menu toggle buttons and submenu accordions frequently lack `aria-expanded` state tracking and `aria-controls` bindings. Screen readers require explicit state management (`true`/`false`) in JavaScript to convey whether a collapsible element is open or closed, and identifying the controlled region is critical for accessible navigation.
**Action:** Always pair mobile navigation interactions (like `toggleClass('active')`) with explicit `aria-expanded` DOM updates (`attr('aria-expanded', isActive ? 'true' : 'false')`), and ensure `aria-controls` is hardcoded in the HTML connecting triggers to targets. Ensure unselected siblings are also updated to `false`.
