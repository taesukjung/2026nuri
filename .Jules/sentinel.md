## 2024-06-15 - LFI/Path Traversal via Express Params
**Vulnerability:** Express dynamic routing using `/:dir/:file` directly passed into `res.render()` allows potential Local File Inclusion / Path Traversal attacks.
**Learning:** Using unsanitized URL parameters directly in `res.render()` exposes the file system to traversal attacks. Express router regex is an effective, simple validation method right at the routing layer.
**Prevention:** Always enforce strict Express route-level regex constraints (e.g., `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) when passing URL parameters into file paths or template rendering functions.
