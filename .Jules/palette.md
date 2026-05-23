## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.
## 2024-05-23 - Add dynamic aria-expanded to mobile menu accordion
**Learning:** Mobile menu buttons and accordion submenu links need `aria-expanded` and `aria-controls` attributes that are dynamically updated via JavaScript to clearly communicate their state to screen reader users. It's also important to update unselected siblings when one opens.
**Action:** Ensure `aria-expanded` toggles from "false" to "true" in JS event handlers, using explicitly stringified values, and set siblings' attributes to "false".
## 2024-05-23 - Handle Side Effects on Accessibility State
**Learning:** When updating ARIA attributes dynamically via JavaScript in existing UI logic, take extreme care not to inadvertently alter or extend original behaviors (like closing the main menu instead of just submenus). This can introduce unintended side effects, such as trapping scroll states (`body overflow`) or interfering with the main toggle trigger.
**Action:** Strictly limit ARIA attribute changes (`aria-expanded`) to elements relevant to the specific behavior originally implemented in the event listener block, rather than piggybacking new functional behavior alongside the accessibility updates.
