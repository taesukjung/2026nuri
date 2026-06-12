## 2024-06-12 - Prevent Local File Inclusion (LFI) / Path Traversal in View Routes
**Vulnerability:** Dynamic view routes (`/:dir/:file`) blindly pass unsanitized route parameters to `res.render()`, enabling Local File Inclusion (LFI) and path traversal via URL manipulation.
**Learning:** Express route parameters match broadly by default. Passing them directly into file path resolution functions without validation or sanitization is a critical security risk.
**Prevention:** Use strict route-level regex constraints (e.g., `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) to whitelist acceptable parameter formats at the routing layer.
