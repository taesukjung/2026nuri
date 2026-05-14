
## 2024-05-14 - Prevent LFI with Route Regex Constraints
**Vulnerability:** Path Traversal (LFI) in dynamic view endpoints
**Learning:** `res.render` with unvalidated URL parameters `req.params.dir` and `req.params.file` allowed users to bypass middleware checks using URL-encoded payloads like `..%2F` to traverse directories.
**Prevention:** Use Express strict route-level regex constraints (e.g. `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) to restrict route parameters.
