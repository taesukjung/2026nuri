## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.

## 2026-02-12 - Icon-only Image Accessibility
**Learning:** Icon-only elements implemented simply as an `<img>` tag without an interactive wrapper are entirely untabbable and unannounced by screen readers as actionable.
**Action:** Wrap icon-only actionable images in `<button type="button">`, apply descriptive `aria-label` to the button, and set the image's `alt=""` to prevent redundant screen reader announcements.
