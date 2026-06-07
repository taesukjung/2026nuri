## 2024-05-19 - ARIA attributes on mobile menu
**Learning:** Adding ARIA attributes like `aria-expanded` and `aria-controls` to mobile menus and accordions significantly improves accessibility for screen reader users, but dynamic state must be managed identically across duplicated logic (e.g. `main.js` and `sub.js`).
**Action:** When updating ARIA states in JS, ensure changes are consistently applied wherever the UI logic is duplicated.
