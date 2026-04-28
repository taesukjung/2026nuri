## 2024-05-24 - Express Dynamic View Route LFI Prevention
**Vulnerability:** Path traversal (LFI) vulnerability in Express dynamic view routes where `res.render()` parameter was constructed using user-provided, unconstrained route parameters (`/:dir/:file`).
**Learning:** URL-encoded path segments like `%2F` are decoded by Express before route matching, enabling traversal patterns like `..%2F..%2F..%2Fetc/passwd` to reach `res.render()` if route parameters are simply strings.
**Prevention:** Always restrict dynamic route parameters used in file operations or template rendering with strict regex constraints directly in the route definition (e.g., `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`).
