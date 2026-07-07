## 2026-07-07 - Path Traversal in Express View Routes
**Vulnerability:** Dynamic view routes (e.g., `/:dir/:file`) were directly passing unsanitized URL parameters to `res.render()`, enabling Local File Inclusion (LFI) / Path Traversal.
**Learning:** Express `res.render` can be exploited if the path arguments are constructed dynamically from user input without validation.
**Prevention:** Always enforce strict Express route-level regex constraints (e.g., `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) instead of using plain parameters for file paths.
