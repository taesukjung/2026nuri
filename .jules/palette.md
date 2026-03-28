## 2024-03-28 - Semantic Button Wrappers for Icon-Only Interactivity
**Learning:** Interactive icon-only elements (e.g., the language selector globe icon) must be wrapped in semantic `<button type="button">` tags with descriptive `aria-label` attributes and inline reset styles (`background: none; border: none; padding: 0; cursor: pointer; display: flex;`) to maintain visual layout while ensuring keyboard accessibility and screen reader support without needing custom CSS.
**Action:** Always wrap interactive standalone images or icons in semantic buttons instead of relying on `img` elements.
