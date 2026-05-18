## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.
## 2024-05-18 - Improve Mobile Navigation Accessibility
**Learning:** Screen readers require explicit ARIA attributes (`aria-expanded` and `aria-controls`) to understand the state of mobile toggle buttons and accordion submenus. Additionally, wrapping icons in semantic `<button aria-label="...">` tags and setting the image `alt=""` prevents redundant and confusing screen reader announcements.
**Action:** Always verify that interactive mobile menus and submenus dynamically update `aria-expanded` states via JavaScript, and ensure icon-only buttons use semantic tags with descriptive ARIA labels while omitting the image's inner alt text.
