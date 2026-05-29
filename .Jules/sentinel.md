## 2024-06-03 - Fix Path Traversal in Dynamic Routing
**Vulnerability:** Local File Inclusion (LFI) via path traversal due to unconstrained dynamic route parameters (`/:dir/:file`) in `routes/move.js` and `routes/enMove.js`.
**Learning:** URL-encoded traversal payloads can bypass some simple checks; Express route-level regex allowlists (`/:dir([a-zA-Z0-9_-]+)`) are a robust defense against malformed parameters reaching file system operations like `res.render`.
**Prevention:** Always strictly enforce allowable character patterns using route-level regular expressions for any dynamic parameter that maps directly to a file path.
