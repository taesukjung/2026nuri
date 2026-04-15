## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.

## 2026-04-15 - Icon-only Globe Interaction Accessibility
**Learning:** The language selector globe icon was implemented as a raw image, missing keyboard accessibility and semantic meaning. Wrapping it in a semantic button with an `aria-label` provides necessary screen reader context, while clearing the image's `alt` text prevents redundant announcements.
**Action:** Always wrap interactive icon-only elements in a `<button type="button">` with an `aria-label` and `alt=""` on the child `<img>`. Use existing `.tab-btn` class to maintain visual styling without adding custom CSS.
