## 2024-06-25 - Fix Path Traversal in Dynamic Routes
**Vulnerability:** The `/move` and `/en/move` routes accepted unsanitized `/:dir/:file` URL parameters and passed them directly to `res.render()`, creating a Local File Inclusion (LFI) / path traversal vulnerability.
**Learning:** Passing unsanitized Express path parameters directly to template engines allows attackers to specify arbitrary file paths, potentially exposing internal application files or causing denial of service.
**Prevention:** Always enforce strict Express route-level regex constraints (e.g., `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) on dynamic view routes to prevent path traversal.
