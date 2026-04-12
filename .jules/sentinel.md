
## 2026-04-12 - [Critical] Fix LFI in Dynamic View Routes
**Vulnerability:** The dynamic view routes (`routes/move.js`, `routes/enMove.js`) lacked validation on `:dir` and `:file` parameters, allowing arbitrary Local File Inclusion (LFI) via path traversal (e.g., `../`).
**Learning:** In Express, URL-encoded path segments (like `%2F`) are decoded before route matching. Relying solely on standard Express routing for file inclusion without strict regex constraints is a critical anti-pattern. The regex validation must accommodate optional extensions without breaking existing functionality.
**Prevention:** Always apply strict route-parameter regex constraints (e.g., `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) to any endpoint that dynamically resolves file paths for `res.render()` or `res.sendFile()`.
