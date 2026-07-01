## 2024-07-01 - Express Path Traversal in res.render
**Vulnerability:** Dynamic view routes (`/:dir/:file`) blindly passed unsanitized URL parameters to `res.render()`, creating a Local File Inclusion (LFI) / path traversal vulnerability allowing attackers to render arbitrary files.
**Learning:** `res.render()` in Express can be exploited for path traversal if user input is not strictly validated. Express allows route parameters to be constrained using regular expressions.
**Prevention:** Always enforce strict route-level regex constraints (e.g., `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) when using dynamic view routes to prevent directory traversal and LFI.
