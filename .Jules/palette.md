## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.

## 2024-05-22 - Add ARIA attributes to mobile navigation
**Learning:** Mobile menu buttons and accordion submenu links require dynamic `aria-expanded` states to communicate correctly with screen readers. Updating this state programmatically alongside CSS class toggles makes the navigation significantly more accessible.
**Action:** Next time implementing or updating a mobile navigation menu or accordion, explicitly add `aria-expanded` and `aria-controls` attributes, and ensure the JavaScript click handlers update the `aria-expanded` state dynamically when the menu opens and closes.
