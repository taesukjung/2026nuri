## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.

## 2025-04-19 - Accessible Icon Buttons
**Learning:** Interactive icon-only images (like the globe language selector) relying on `cursor: pointer` lack keyboard focus and semantic meaning.
**Action:** Wrap such images in `<button>` elements, use `.tab-btn` to strip default button styling without custom CSS, set a descriptive `aria-label` on the button, and use `alt=""` on the image to prevent redundant screen reader announcements.
