
## 2024-05-30 - Fix LFI vulnerability in dynamic view routes
**Vulnerability:** Dynamic route controllers `/:dir/:file` did not constrain parameter values, allowing Path Traversal via URL-encoded characters (like `..%2F..%2F`), potentially exposing files on the filesystem.
**Learning:** URL encoded payload can bypass traditional middleware checks. Even dynamic view rendering routes require strict regular expression constraints at the Express routing level.
**Prevention:** Use regex constraints directly in Express route definitions, for example `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`.
