## 2024-06-28 - Path Traversal (LFI) in dynamic view routes
**Vulnerability:** The application directly passed unsanitized URL parameters (`/:dir/:file`) to `res.render()` in `routes/move.js` and `routes/enMove.js`, creating a Local File Inclusion / Path Traversal vulnerability.
**Learning:** Using dynamic route parameters directly in file paths or rendering engines without validation allows attackers to traverse directories and potentially read arbitrary files on the server or render unintended views.
**Prevention:** Always enforce strict Express route-level regex constraints (e.g., `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) when passing URL parameters to file system operations or rendering engines.
