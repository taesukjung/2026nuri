## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.

## $(date +%Y-%m-%d) - Icon Accessibility Pattern
**Learning:** Icon-only interactive elements (like the globe language selector in `views/layout/nav.html`) were implemented as raw `<img>` tags, making them inaccessible via keyboard.
**Action:** Always wrap interactive `<img>` or `<svg>` tags in a `<button type="button">` with a descriptive `aria-label`, and set the image's `alt` text to empty (`alt=""`) to prevent redundant screen reader announcements. Utilize existing utility classes (like `.tab-btn`) for visual resetting.
