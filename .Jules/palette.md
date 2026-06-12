## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.
## 2024-06-12 - Chatbot Form Accessibility
**Learning:** The chatbot UI had text inputs with no placeholder/title/aria-label and icon-only send buttons without `aria-label`, failing WCAG requirements for interactive elements.
**Action:** Always add `aria-label` to icon-only `<button>` elements, and ensure `<input>` fields have a `placeholder`, `title`, and `aria-label` when standard visible `<label>` tags are missing or impractical in the design.
