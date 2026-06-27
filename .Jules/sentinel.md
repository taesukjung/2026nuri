## 2026-06-27 - Prevent Path Traversal in Dynamic View Routes
**Vulnerability:** Dynamic route parameters (/:dir/:file) were passed directly to res.render() without validation, enabling local file inclusion (LFI) and path traversal.
**Learning:** In Express, user-supplied route parameters used for template rendering must be strictly constrained to prevent attackers from accessing arbitrary files on the filesystem.
**Prevention:** Always enforce strict route-level regex constraints (e.g., /:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)) when parameters dictate file paths.
