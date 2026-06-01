## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.

## 2024-06-01 - Mobile Menu and Accordion Accessibility
**Learning:** The mobile hamburger menu and accordion submenus lacked dynamic ARIA attributes, making it difficult for screen reader users to understand the current state of the navigation.
**Action:** Added `aria-expanded` and `aria-controls` to the toggle buttons and dynamically updated them via JavaScript (`attr('aria-expanded', isActive ? 'true' : 'false')`). Also, ensure unselected siblings are set to `false`. Always manage ARIA state in tandem with visual state toggles.
