## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.
## 2025-04-16 - Semantic Button Replacements
**Learning:** In this project, replacing an interactive `<img>` tag (like the globe icon) with a semantic `<button>` requires specific handling to preserve layout. Wrapping the image without adding custom CSS is possible by applying the existing `.tab-btn` class to the button to reset visual styles.
**Action:** When wrapping an icon-only image in a `<button>` for accessibility, use the `.tab-btn` class for a visual reset, apply an `aria-label` to the button, and set the image's `alt=""` to avoid redundant screen reader announcements.
