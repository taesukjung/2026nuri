## 2024-03-27 - [Interactive Icon Semantic Button Replacement]
**Learning:** Interactive icon-only elements (e.g., the language selector globe icon in views/layout/nav.html) must be wrapped in semantic <button type="button"> tags with descriptive aria-label attributes and inline reset styles (background: none; border: none; padding: 0; cursor: pointer; display: flex;) to maintain visual layout while ensuring keyboard accessibility.
**Action:** Always check icon-only interactive elements and convert them to semantic buttons instead of relying purely on image tags with click handlers.
