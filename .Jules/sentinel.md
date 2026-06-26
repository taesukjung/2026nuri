
## 2026-06-26 - Prevent Local File Inclusion (LFI) via Route Regex Constraints
**Vulnerability:** Dynamic view routes (e.g., routes/move.js) passed unsanitized URL parameters directly to res.render(), creating a Local File Inclusion (LFI) and path traversal risk.
**Learning:** In Express, user input mapped to route parameters must never be trusted implicitly when used to locate or render files on the server.
**Prevention:** Always enforce strict Express route-level regex constraints (e.g., /:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)) to guarantee parameters contain only safe characters.
