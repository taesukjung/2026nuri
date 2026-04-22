
## 2026-04-22 - [CRITICAL] Fix Path Traversal in Dynamic View Rendering
**Vulnerability:** `res.render()` in `routes/move.js` and `routes/enMove.js` used raw route parameters (`req.params.dir`, `req.params.file`) without validation, allowing Local File Inclusion (LFI) via path traversal.
**Learning:** In Express routes, URL encoded path segments (e.g., `%2F` for `/`) are decoded *before* route matching. Even if `req.params` seems bound by `/`, path traversal is still possible if no regex is enforced.
**Prevention:** Dynamic view routes must maintain strict Express route-level regex constraints (like `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) to prevent path traversal vulnerabilities.
