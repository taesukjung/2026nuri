## 2024-06-13 - LFI Vulnerability via Dynamic Express Routes
**Vulnerability:** Dynamic Express routes (`/:dir/:file`) were passing unsanitized route parameters directly to `res.render()`, creating a Local File Inclusion (LFI) / path traversal vulnerability.
**Learning:** Passing generic route parameters directly into template paths in `res.render()` allows users to traverse directories and potentially read unintended files on the server.
**Prevention:** Always enforce strict route-level regex constraints (e.g., `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) on dynamic route parameters when they dictate file paths.
