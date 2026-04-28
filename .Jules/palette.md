## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.
## 2026-02-12 - Icon-Only Button Accessibility
**Learning:** Found an interactive icon (language selector globe) implemented as a standalone `<img>` tag without keyboard focusability or a semantic wrapper, which is inaccessible to screen readers and keyboard users.
**Action:** Replace standalone interactive `<img>` tags with semantic `<button type="button">` wrappers, moving the image's `alt` description to the button's `aria-label` and setting the image `alt=""` to prevent redundant screen reader announcements. Utilize existing utility classes (like `.tab-btn`) to strip default button styling.
