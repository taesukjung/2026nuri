## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.

## 2026-02-12 - Missing Navigation ARIA states
**Learning:** The mobile navigation menu lacked proper `aria-expanded` and `aria-controls` attributes, rendering the toggles inaccessible to screen reader users since they wouldn't receive feedback on state changes.
**Action:** Add dynamic `aria-expanded` to toggle buttons and update the `aria-label` in JavaScript, and add static `aria-controls` referencing distinct IDs on submenu target containers. Apply this pattern to accordion/dropdown elements across the site.
