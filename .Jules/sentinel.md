## 2024-05-18 - [CRITICAL] Express Dynamic View Route Path Traversal
**Vulnerability:** Unsanitized route parameters `/:dir/:file` were passed directly to `res.render()`, allowing arbitrary file or template inclusion via path traversal.
**Learning:** Dynamic view routing based directly on user input is dangerous without explicit constraints. Express route regex patterns are an effective mitigation at the routing layer.
**Prevention:** Always use strict Express route-level regex constraints (e.g., `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) for dynamic views instead of open parameters to prevent LFI/path traversal.
