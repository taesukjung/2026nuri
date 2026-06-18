## 2024-05-18 - Mobile Navigation ARIA Expanded
**Learning:** When using jQuery to handle mobile menu and accordion navigation, `aria-expanded` states must be explicitly stringified (`'true'` or `'false'`) and toggled alongside class changes. Sibling states should also be reset when opening a new submenu to ensure correct screen reader feedback.
**Action:** Always verify that interactive elements managed by JavaScript dynamically update their ARIA states correctly, especially in mobile views.
