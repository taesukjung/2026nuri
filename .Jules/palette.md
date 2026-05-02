## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.

## 2026-02-10 - Icon-Only Button Accessibility Pattern
**Learning:** Informational icon images (like the language selection globe in the navigation bar) used as interactive elements were marked up as plain `<img>` tags, making them inaccessible to keyboard users and screen readers.
**Action:** Wrap icon images in semantic `<button type="button" aria-label="...">` elements for keyboard accessibility. Add a visual reset class (like `.tab-btn`) to the button and set the inner `<img>` tag's `alt` attribute to `""` to prevent redundant screen reader announcements.
