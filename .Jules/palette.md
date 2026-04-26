## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.

## 2026-04-26 - Navigation Icon Accessibility Reset Pattern
**Learning:** Icon-only navigation elements (like the globe icon) rely on structural `<img>` tags, making them inaccessible to keyboard/screen readers. To apply a semantic `<button>` wrapper without violating the "no custom CSS" rule, the existing `.tab-btn` class serves as a perfect visual reset.
**Action:** When wrapping icon-only images in semantic buttons for accessibility, utilize the `.tab-btn` class to strip default button styling, and always move the descriptive text from the `img alt` to the `button aria-label`.
