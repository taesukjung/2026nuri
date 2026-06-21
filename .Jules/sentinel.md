## 2024-06-21 - Fix Local File Inclusion in dynamic routes
**Vulnerability:** Path traversal / LFI via unsanitized `/:dir/:file` URL parameters passed to `res.render()`.
**Learning:** Express route parameters without regex constraints allow traversal sequences (like `..`) to be passed to view renderers, potentially exposing arbitrary files.
**Prevention:** Always enforce strict route-level regex constraints (e.g., `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) when using URL parameters dynamically in file paths or templates.
