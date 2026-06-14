
## 2024-10-24 - Path Traversal (LFI) in Dynamic View Routes
**Vulnerability:** The application used unrestrained URL parameters (`/:dir/:file`) directly in `res.render()`, allowing for Local File Inclusion (LFI) and path traversal attacks.
**Learning:** In Express, unconstrained route parameters match any characters including `..` and slashes depending on encoding, which can be passed straight to view engines.
**Prevention:** Always enforce strict route-level regex constraints (e.g., `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) to sanitize input implicitly before it reaches handlers.
