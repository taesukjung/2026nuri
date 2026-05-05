## 2024-05-05 - Fix Path Traversal in Dynamic Route Endpoints
**Vulnerability:** Local File Inclusion (LFI) via Path Traversal on dynamic move endpoints (`/move/:dir/:file`). Unsanitized parameters were passed directly into `res.render()`.
**Learning:** Even though basic middleware might block standard `..` paths, URL-encoded path traversal payloads (e.g., `..%2F..%2F`) bypassed simple path checking and allowed arbitrary file inclusion/reading.
**Prevention:** Always use route-level regex constraints (e.g., `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) to enforce a whitelist pattern for route parameters mapped to filesystem resources.
