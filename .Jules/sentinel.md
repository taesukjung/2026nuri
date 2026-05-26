## 2024-05-26 - Fix Path Traversal in dynamic view routes
**Vulnerability:** Local File Inclusion (LFI) / Path Traversal in `routes/move.js` and `routes/enMove.js` via dynamic `:dir/:file` routing.
**Learning:** Simple URL parameters passed directly to `res.render()` without validation allow URL-encoded traversal payloads (e.g., `..%2F..%2F`) to bypass simple middleware or framework checks.
**Prevention:** Use Express route-level regex constraints (e.g., `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) to enforce strict allowlists for URL parameters used in file paths.
