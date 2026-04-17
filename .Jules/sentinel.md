## 2024-04-17 - Express Dynamic View Path Traversal
**Vulnerability:** The dynamic view routes (`routes/move.js`, `routes/enMove.js`) accepted unconstrained route parameters (`/:dir/:file`) that were directly concatenated into `res.render()`, allowing Local File Inclusion (LFI) via path traversal (e.g., `/move/..%2F/etc%2Fpasswd`).
**Learning:** Express decodes URL-encoded parameters before route matching. Relying on simple path variables when rendering views allows attackers to break out of the intended directory.
**Prevention:** Use strict regex constraints at the Express route definition level (e.g., `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) to whitelist allowed characters and implicitly block traversal sequences like `..` or `/`.
