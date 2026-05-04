## 2024-05-24 - Fix Local File Inclusion (LFI) in dynamic view routes
**Vulnerability:** `routes/move.js` and `routes/enMove.js` passed `req.params.dir` and `req.params.file` directly to `res.render()` without validation, allowing directory traversal and Local File Inclusion (LFI).
**Learning:** Dynamic view routes (e.g., `routes/move.js`, `routes/enMove.js`) must maintain strict Express route-level regex constraints to prevent Local File Inclusion (LFI) path traversal vulnerabilities.
**Prevention:** Ensure modifications to dynamic view routes use regex constraints (like `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) to validate file parameters and block directory traversal attempts.
