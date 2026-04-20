## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.

## 2024-04-20 - Semantic Button Replacements for Interactive Images
**Learning:** Interactive UI elements (like the globe icon language selector) were implemented as plain `<img>` tags with `cursor: pointer`, preventing keyboard navigation and screen reader interaction.
**Action:** Always wrap interactive icon images in `<button type="button">` with `.tab-btn` (for CSS reset), add a descriptive `aria-label`, and set the image `alt=""` to avoid redundant announcements.
