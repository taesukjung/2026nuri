## 2024-06-24 - Local File Inclusion (LFI) in dynamic view routing
**Vulnerability:** Path traversal vulnerability in dynamic template rendering (`res.render`) via unsanitized URL parameters (`/:dir/:file`).
**Learning:** URL parameters mapped directly to file paths without validation allow attackers to perform Local File Inclusion, traversing the directory tree to access arbitrary templates or files.
**Prevention:** Always enforce strict constraints, such as Express route-level regex, to sanitize and restrict dynamic path segments.
