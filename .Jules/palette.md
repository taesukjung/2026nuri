## 2024-06-15 - ARIA attributes for Mobile Menu
**Learning:** The mobile menu toggle and accordion links lack `aria-expanded` and `aria-controls` attributes, making it difficult for screen readers to understand the menu state.
**Action:** Always add `aria-expanded` and `aria-controls` to mobile menu buttons and accordion submenu links. Ensure the `aria-expanded` state is dynamically updated in the associated JavaScript handlers when the menu or submenu opens/closes.
