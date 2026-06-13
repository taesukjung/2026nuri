## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.

## 2024-06-13 - Mobile Navigation Accessibility
**Learning:** The mobile menu toggle and accordion submenus lacked stateful ARIA attributes (`aria-expanded`, `aria-controls`), making it difficult for screen reader users to understand navigation state changes. Additionally, the duplication of logic across `public/js/main.js` and `public/js/sub.js` requires careful synchronization when applying accessibility fixes.
**Action:** Always pair mobile menu buttons and accordion links with dynamically updated `aria-expanded` attributes (using stringified booleans like `'true'`) and static `aria-controls` attributes referencing the target elements' IDs. Ensure unselected sibling accordions explicitly set `aria-expanded` to `'false'`.
