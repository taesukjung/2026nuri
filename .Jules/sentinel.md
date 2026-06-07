## 2024-06-07 - LFI Path Traversal in Dynamic View Routes
**Vulnerability:** The dynamic view routes mapping `/:dir/:file` directly to `res.render()` without validation allows Local File Inclusion (LFI) via path traversal using URL-encoded payloads like `..%2F`.
**Learning:** Express simple string routes don't constrain characters. URL-encoded slashes bypass simple checks, making it easy to traverse up to sensitive files.
**Prevention:** Use strict route-level regex parameters `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)` to build an allowlist directly in the routing logic, rejecting malicious path characters entirely.
