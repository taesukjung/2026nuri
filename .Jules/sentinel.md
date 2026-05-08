## 2024-05-08 - LFI in Dynamic View Routes
**Vulnerability:** Path traversal (LFI) vulnerability in `routes/move.js` and `routes/enMove.js` due to unconstrained Express route parameters `:dir` and `:file` being directly passed to `res.render()`.
**Learning:** URL-encoded traversal payloads (`..%2F`) can bypass standard path checks when mapped to route parameters, allowing attackers to access arbitrary view templates or files.
**Prevention:** Apply strict Express route-level regex constraints (e.g., `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) to ensure parameters only match valid, alphanumeric directory and file names without path separator characters.
