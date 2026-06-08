## 2024-06-08 - LFI Path Traversal in Dynamic View Routes
**Vulnerability:** Local File Inclusion (LFI) via path traversal payloads (`..%2F..%2F`) bypassed basic Express middleware checks, allowing access to arbitrary templates or system files due to overly permissive `/dir/file` route definitions in `move.js` and `enMove.js`.
**Learning:** Simple URL parameter binding without restrictions (`/:dir/:file`) leaves the route vulnerable to directory traversal when parameters are directly concatenated into `res.render()`.
**Prevention:** Maintain strict Express route-level regex constraints (e.g., `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) to act as an allowlist against traversal characters.
