## 2024-05-24 - [Path Traversal in View Rendering]
**Vulnerability:** Express routes directly passed unsanitized URL parameters (`/:dir/:file`) to `res.render()`, allowing Local File Inclusion (LFI) / path traversal.
**Learning:** Using variables in `res.render` without strict constraints can expose arbitrary views or files on the filesystem.
**Prevention:** Always enforce strict Express route-level regex constraints (e.g., `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) when passing URL parameters to view render functions.
