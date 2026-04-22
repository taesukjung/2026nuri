## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.

## 2026-02-10 - Icon-Only Semantic Button Replacements
**Learning:** Interactive icon-only elements (like the language selection globe) are sometimes implemented as naked `<img>` tags, making them inaccessible to keyboard users and lacking semantic meaning.
**Action:** Always wrap interactive icon-only images in semantic `<button>` elements with descriptive `aria-label` attributes. Set the inner image's `alt` to empty (`alt=""`) to prevent redundant screen reader announcements, and apply an existing CSS reset class (like `.tab-btn`) to maintain visual design without adding custom styles.
