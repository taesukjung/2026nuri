## 2024-05-24 - Fix LFI Path Traversal in Dynamic Routes
**Vulnerability:** Unsanitized parameters (`:dir/:file`) were used in Express dynamic route `res.render()` calls (`routes/move.js` and `routes/enMove.js`), exposing a Local File Inclusion (LFI) / path traversal vulnerability (e.g., using `..%2F..%2F`).
**Learning:** Simple middleware path checks can be bypassed by URL-encoded traversal payloads.
**Prevention:** Implement strict Express route-level regex constraints (e.g., `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) to explicitly whitelist allowed characters for directory and file names.
