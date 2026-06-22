## 2024-06-22 - Fix Local File Inclusion (LFI) via Path Traversal
**Vulnerability:** Dynamic view routes (`/:dir/:file`) were directly passing unsanitized URL parameters to `res.render()`, allowing Local File Inclusion (LFI) and path traversal.
**Learning:** Express route parameters are unconstrained strings by default, meaning users can pass `..` to traverse directories and potentially read or execute unauthorized template files.
**Prevention:** Always enforce strict Express route-level regex constraints (e.g., `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) on dynamic view routes to prevent path traversal.
