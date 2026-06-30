## 2024-06-30 - Fix Path Traversal (LFI) in view routes
**Vulnerability:** Dynamic view routes (`routes/move.js`, `routes/enMove.js`) were accepting unsanitized URL parameters (`/:dir/:file`) and passing them directly to `res.render()`.
**Learning:** This pattern allows attackers to use `..` (directory traversal) to access sensitive files outside the intended views directory, potentially leading to Local File Inclusion (LFI).
**Prevention:** Always enforce strict Express route-level regex constraints (e.g., `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) to restrict allowed characters in route parameters before passing them to view rendering engines.
