## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.

## 2024-04-25 - Icon-only Image Accessibility
**Learning:** The language selector globe icon (`views/layout/nav.html`) was an interactive `<img>` that lacked keyboard focusability.
**Action:** Wrap interactive icon-only images in `<button type="button" class="tab-btn">` elements with descriptive `aria-label`s, and set the inner image `alt` to `""` to prevent redundant screen reader announcements. Use existing unstyled classes like `.tab-btn` to prevent visual disruption.
