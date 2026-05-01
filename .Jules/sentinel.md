## 2024-05-01 - Fix Path Traversal in Dynamic Render Routes
**Vulnerability:** Path Traversal (LFI) vulnerability in dynamic route parameters mapped directly to `res.render()` without validation (e.g., `/:dir/:file` to `res.render(dir + "/" + file)`).
**Learning:** URL encoded path segments (like `%2F` for `/` or `..%2f`) are decoded before Express route matching. This allows attackers to escape the intended directory and potentially read sensitive files or cause errors if the view engine attempts to render them.
**Prevention:** Ensure dynamic view routes maintain strict Express route-level regex constraints (like `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) to effectively block both direct and URL-encoded path traversal attacks while allowing normal paths and optional extensions.
