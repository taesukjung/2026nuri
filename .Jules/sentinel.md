## 2024-04-30 - Fix Path Traversal in Express dynamic view routes
**Vulnerability:** Path traversal (LFI) in `/move/:dir/:file` and `/en/move/:dir/:file` endpoints allowing arbitrary file read/render (e.g. `/move/about/..%2F..%2Fetc%2Fpasswd`).
**Learning:** Express decodes URL-encoded path segments (like `%2F` for `/`) *before* route matching, so checking for `%2F` inside the route handler is too late. The best mitigation for dynamic views is route-level regex validation.
**Prevention:** Use strict regex constraints in Express route parameters (e.g., `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) to enforce allowed character sets and block traversal characters entirely before the route handler is even invoked.
