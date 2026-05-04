## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.
## 2024-05-04 - Globe Icon Accessibility
**Learning:** The globe language selector in the navigation (`views/layout/nav.html`) was purely an image (`<img>`) without semantic interactive context for screen readers and keyboard users. Wrapping it in a semantic `<button>` with an `aria-label` provides necessary context, and clearing the `<img>` `alt` attribute prevents redundant screen reader announcements.
**Action:** Always wrap interactive icons in semantic `<button>` elements with clear `aria-label`s, and set the inner `<img>` `alt` text to an empty string to avoid redundancy.
