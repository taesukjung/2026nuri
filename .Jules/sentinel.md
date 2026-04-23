## 2024-05-15 - Path Traversal in Dynamic Routing
**Vulnerability:** Dynamic route controllers (`routes/move.js` and `routes/enMove.js`) accepted arbitrary path segments `/:dir/:file` and concatenated them directly into `res.render()`, allowing Local File Inclusion (LFI) via path traversal.
**Learning:** URL encoded path segments (e.g., `%2F` for `/`) are decoded before route matching in Express. Route parameters must have strict character validation.
**Prevention:** Always apply strict regex constraints (e.g., `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) at the Express route level to validate segments before they enter controller logic.
