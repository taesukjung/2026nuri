## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.
## 2024-05-03 - Language Selector Accessibility
**Learning:** The language selector icon was a plain `<img>` element, which lacks keyboard focusability and semantic meaning for screen readers, making it inaccessible to keyboard users.
**Action:** Replace `<img>` elements intended for interaction with semantic `<button>` elements. Ensure they have `type="button"`, an appropriate `aria-label`, and that the child image has `alt=""` to avoid redundant announcements.
