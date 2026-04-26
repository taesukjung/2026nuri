## 2024-04-26 - Fix Local File Inclusion (LFI) Path Traversal
**Vulnerability:** Dynamic view routes (`routes/move.js` and `routes/enMove.js`) used unconstrained parameters (`/:dir/:file`) directly in `res.render()`, allowing path traversal (e.g., `/move/..%2f..%2f..%2fetc/passwd`).
**Learning:** In Express routes, URL-encoded path segments are decoded before route matching. Strict regex constraints on route parameters effectively block both direct and URL-encoded path traversal attacks.
**Prevention:** Always use strict route-level regex constraints (like `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) when passing URL parameters directly to file system or template rendering APIs.
