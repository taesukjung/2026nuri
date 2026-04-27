## 2024-04-27 - Path Traversal in Dynamic View Routes
**Vulnerability:** The dynamic view routes (`/:dir/:file`) in `move.js` and `enMove.js` passed unvalidated URL parameters directly to `res.render()`.
**Learning:** In Express routes, URL encoded path segments (like `%2F` for `/`) are decoded *before* route matching. This means an attacker could use path traversal (like `../`) to access unauthorized views or potentially LFI if the view engine is misconfigured.
**Prevention:** Use strict regex constraints on route parameters (e.g., `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) to effectively block path traversal attacks at the routing level.
