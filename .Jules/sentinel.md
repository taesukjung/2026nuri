## 2024-07-06 - Path Traversal in Express View Rendering
**Vulnerability:** Dynamic route parameters `/:dir/:file` were directly passed to `res.render()` without sanitization, allowing potential Local File Inclusion (LFI) via path traversal.
**Learning:** Even view renderers can be exploited if they allow directory traversal sequences in template paths. Express parameters need explicit constraints.
**Prevention:** Enforce strict route-level regex constraints (e.g., `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) on any dynamic paths used for view resolution.
