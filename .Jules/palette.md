## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.
## 2025-05-09 - Icon-only Button Accessibility
**Learning:** Icon-only buttons (like the chatbot send button) lack accessible names, making them invisible to screen readers. Adding an `aria-label` to the button and an empty `alt=""` to the child image fixes this without redundant announcements.
**Action:** Always verify icon-only buttons have an `aria-label` and empty `alt` attribute on their internal image tags.
