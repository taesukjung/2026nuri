
## 2024-06-20 - Fix LFI vulnerability in dynamic view routes
**Vulnerability:** Unsanitized URL parameters (`/:dir/:file`) were passed directly to `res.render()`, creating a path traversal / Local File Inclusion vulnerability.
**Learning:** Passing unconstrained route parameters to view rendering functions without validation can allow attackers to read unintended files or cause application crashes.
**Prevention:** Always enforce strict Express route-level regex constraints (e.g., `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) on dynamic view routes.
