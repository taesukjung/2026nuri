## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.

## 2026-05-01 - Interactive Icon Accessibility
**Learning:** Standalone interactive icons (like the globe language selector in the nav bar) were implemented as plain `<img>` tags, making them inaccessible via keyboard navigation and lacking semantic meaning for screen readers.
**Action:** Wrap such images in semantic `<button type="button">` elements. Add a descriptive `aria-label` to the button, set the image's `alt=""` to prevent redundant announcements, and apply an existing class like `.tab-btn` to remove default button styling without introducing custom CSS.
