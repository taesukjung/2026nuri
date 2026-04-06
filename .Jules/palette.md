## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.

## 2026-02-10 - Icon-Only Button Accessibility in Navigation
**Learning:** The language selector globe icon was implemented as an image without a semantic button, making it inaccessible to keyboard users and lacking interactive context for screen readers.
**Action:** Wrapped the globe `<img>` in a semantic `<button type="button">`, transferred the accessible name to the button via `aria-label="언어 선택"`, set the image `alt=""` to prevent redundancy, and applied CSS resets within the existing `.globe-item` scope.
