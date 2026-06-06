## 2024-05-18 - Fix LFI vulnerability in dynamic routes
**Vulnerability:** Path traversal (LFI) via unconstrained dynamic view routes (`/:dir/:file`) allows reading arbitrary system files using URL-encoded payloads like `..%2F..%2F`.
**Learning:** Dynamic view routes that pipe route parameters directly into `res.render` without sanitization are vulnerable to LFI. Basic Express path routing does not defend against URL-encoded path traversal payloads.
**Prevention:** Use strict Express route-level regex constraints (like `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) to construct allowlists that prevent traversal payloads entirely.
