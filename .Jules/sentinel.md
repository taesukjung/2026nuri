## 2024-05-23 - Prevent Local File Inclusion in Express Dynamic Routes
**Vulnerability:** Express dynamic routes passing `req.params` directly to `res.render()` without validation allow Path Traversal/LFI via url-encoded dots and slashes (e.g., `..%2F`).
**Learning:** Simple middleware path checks are bypassed by URL-encoded payloads. Express route-level regex constraints (`/:dir([a-zA-Z0-9_-]+)`) are required to strictly allowlist valid directory and file names.
**Prevention:** Always apply strict regex allowlists to route parameters used in file path construction.
