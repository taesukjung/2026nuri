## 2024-05-24 - Fix LFI Path Traversal in Dynamic View Routes
**Vulnerability:** The dynamic view routes in `routes/move.js` and `routes/enMove.js` allowed any path characters in `/:dir/:file`, leading to potential Local File Inclusion (LFI) via path traversal techniques (e.g., URL-encoded `..%2F..%2F`).
**Learning:** Express's default string matching in routes leaves parameters open to path traversal. Simple middleware path checks can be bypassed by URL encoding, requiring strict regex-based parameter constraints directly at the route definition.
**Prevention:** Always restrict dynamically rendered template paths by enforcing tight regex patterns (like `/:file([a-zA-Z0-9_.-]+)`) directly within the Express route definition rather than relying on generic middleware.
