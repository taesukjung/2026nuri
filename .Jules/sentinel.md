
## 2024-07-03 - Express Route Local File Inclusion (LFI) via Template Rendering
**Vulnerability:** Dynamic Express view routes passed unsanitized URL parameters (`/:dir/:file`) directly to `res.render()`, creating a Path Traversal / LFI vulnerability.
**Learning:** Even though Express route parameters match path segments, relying solely on them without explicit regex constraints can allow malicious payloads or unintended file exposure if `res.render` attempts to resolve paths dynamically.
**Prevention:** Always enforce strict Express route-level regex constraints (e.g., `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) when passing URL parameters directly to view engines.
