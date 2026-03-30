## 2024-05-24 - Replaced anchor pseudo-buttons with semantic buttons for form submissions
**Learning:** Anchor tags acting as pseudo-buttons (e.g. `javascript:sendMail()`) cause poor accessibility and keyboard navigability.
**Action:** Replace them with `<button type="button">` to improve semantic HTML, keyboard navigability, and screen reader support, ensuring associated CSS is updated to prevent visual regressions.
