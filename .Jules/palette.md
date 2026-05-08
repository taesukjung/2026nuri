## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.

## 2024-05-08 - Language Selector Accessibility
**Learning:** The navigation's language selector was implemented as an unwrapped `<img>` tag with an `alt` attribute and click/hover events attached to the image or an outer `<li>` in CSS. This pattern makes the control completely inaccessible to keyboard users and provides poor context to screen reader users (it lacks button semantics).
**Action:** When making decorative or functional icons interactive, always wrap them in a `<button type="button">`, set a descriptive `aria-label` on the button, and set the image's `alt=""` to prevent redundant screen reader announcements. Reset native button styles via CSS (`background: none; border: none; padding: 0;`) and add a `:focus-visible` state.
