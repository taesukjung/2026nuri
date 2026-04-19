
## 2024-05-19 - [CRITICAL] Path Traversal in Express View Routes
**Vulnerability:** Local File Inclusion (LFI) via path traversal due to unconstrained dynamic parameters `/:dir/:file` in `routes/move.js` and `routes/enMove.js`.
**Learning:** Express URL encoded path segments (`%2F`) are decoded before route matching. An unconstrained route can easily be exploited to traverse the filesystem (e.g. `res.render(req.params.dir + "/" + req.params.file)`).
**Prevention:** Use strict Express route parameter regex like `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)` to constrain values and reject traversal sequences.
