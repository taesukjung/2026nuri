## 2024-05-24 - Fix Path Traversal in Move Routes
**Vulnerability:** The dynamic view routes in `routes/move.js` and `routes/enMove.js` passed `req.params.dir` and `req.params.file` directly to `res.render()` without validating the format. This allowed potential LFI (Local File Inclusion) via path traversal by inputting `../` payloads.
**Learning:** Dynamic view rendering based on user inputs in Express route parameters can be manipulated even when using standard `express.urlencoded` middlewares. URL-encoded payloads like `..%2F` can bypass basic checks.
**Prevention:** Strictly use Regex validations directly in route definitions (e.g., `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) to construct allowlists that prevent path traversal.
