## 2024-05-02 - Path Traversal (LFI) in Dynamic View Routes
**Vulnerability:** Dynamic `res.render()` routes in `move.js` and `enMove.js` lacked route-level parameter constraints, allowing path traversal (Local File Inclusion).
**Learning:** In Express, URL-encoded path segments (`%2F` for `/`) are decoded before route matching. Strict regex constraints like `/:dir([a-zA-Z0-9_-]+)` effectively block both direct and encoded path traversal attacks.
**Prevention:** Always use regex constraints in Express route parameters when using them to dynamically load files or views to ensure only valid filenames and directories are passed.
