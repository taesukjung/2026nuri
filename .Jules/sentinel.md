## 2024-06-29 - [Fix Path Traversal in Express dynamic view routes]
**Vulnerability:** Path traversal vulnerability (LFI) in Express dynamic routing (`/:dir/:file`) that directly passes unsanitized parameters to `res.render()`.
**Learning:** Directly rendering views based on unconstrained route parameters allows attackers to traverse directories and potentially include unauthorized files.
**Prevention:** Always enforce strict Express route-level regex constraints (e.g., `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) to restrict allowed inputs to safe characters.
