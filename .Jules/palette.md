## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.
## 2024-05-14 - Dynamic ARIA expanded for navigation components
**Learning:** Ensure that mobile menu toggles and accordion submenus dynamically update their `aria-expanded` state ('true' or 'false') and include `aria-controls` for better screen reader accessibility.
**Action:** Whenever building collapsible navigation patterns (like mobile hamburger menus or submenus), explicitly wire the `aria-expanded` toggle in the click event handlers.
