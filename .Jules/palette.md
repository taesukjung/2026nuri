## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.
## 2026-02-10 - Mobile Navigation ARIA States
**Learning:** Mobile accordion navigation required dynamic `aria-expanded` and `aria-controls` for accessibility, which was entirely missing. Adding `role="button"` to anchor tags functioning purely as toggles is also a necessary pattern to prevent screen readers from announcing them as standard links.
**Action:** Always add dynamic ARIA states to custom accordion menus and ensure toggle links specify `role="button"`. Ensure these changes are synced across duplicated client-side scripts like `main.js` and `sub.js`.
