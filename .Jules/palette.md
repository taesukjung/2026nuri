## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.
## 2024-06-21 - Dynamic ARIA Expansion for Accordion Menus
**Learning:** For interactive menus like mobile toggles and accordions that use jQuery class toggling (`.toggleClass('active')`), screen readers are not natively aware of state changes unless `aria-expanded` is explicitly updated. Applying static ARIA attributes is insufficient; the attributes must be dynamically toggled via JS events (click, resize, outside click) alongside the CSS classes.
**Action:** Always bind `aria-expanded` updates to the same event handlers that handle `.active` CSS class toggling in UI components.
