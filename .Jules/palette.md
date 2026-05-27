## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.
## 2024-05-27 - Dynamic ARIA Expansion for Navigation
**Learning:** Mobile menu toggles and accordion submenus require dynamic `aria-expanded` attributes to properly communicate their state (open/closed) to screen readers. Relying solely on visual CSS classes like `.active` is insufficient for non-visual users.
**Action:** When implementing or modifying custom toggle interactions (like hamburger menus or accordions) using jQuery/JS, explicitly toggle `aria-expanded` and `aria-label` attributes alongside the visual `.active` class toggles to ensure the interaction state is accessible.
