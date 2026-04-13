## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.

## 2024-04-13 - Icon Button Accessibility Wrap
**Learning:** Found an existing `.tab-btn` CSS class in `public/css/sub.css` which provides a clean visual reset (`background: none; border: none; padding: 0;`) for buttons. This solves the challenge of wrapping icon-only images in semantic `<button>` tags without violating the strict "no custom CSS" and "no inline styles" boundaries of this codebase.
**Action:** Always use the existing `.tab-btn` class when converting non-interactive interactive icons to accessible semantic buttons to adhere to visual and architectural constraints.
