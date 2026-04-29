## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.
## 2026-02-10 - Keyboard Accessible Language Selector
**Learning:** The language selector globe icon (`views/layout/nav.html`) was purely an `<img>` tag and not keyboard focusable, making it inaccessible to keyboard/screen reader users. Wrapping it in a `<button>` restores interaction semantics.
**Action:** Wrapped the icon in a semantic `<button type="button" aria-label="...">` and applied the existing `.tab-btn` class to visually reset the button (removing background/border) without needing custom CSS. Removed the `alt` text from the `<img>` to prevent redundant screen reader announcements.
