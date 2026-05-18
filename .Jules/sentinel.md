## 2024-05-18 - Fix Path Traversal in Dynamic View Routes
**Vulnerability:** Local File Inclusion (LFI) via path traversal in dynamic Express routes (`routes/move.js`, `routes/enMove.js`) lacking path constraints.
**Learning:** URL-encoded traversal payloads (e.g., `..%2F..%2F`) can bypass simple middleware path checks, making regex-based route constraints critical for dynamic views.
**Prevention:** Always enforce strict Express route-level regex constraints (like `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) on user-supplied path parameters mapped to views.
