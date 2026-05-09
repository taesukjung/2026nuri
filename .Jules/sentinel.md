## 2024-05-23 - Fix LFI Path Traversal in Dynamic Routes
**Vulnerability:** Path traversal (LFI) via unrestricted dynamic Express route parameters (`/:dir/:file`) allowing arbitrary file rendering.
**Learning:** Simple middleware path checks can be bypassed using URL-encoded payloads (e.g., `..%2F..%2F`). Strict Express route-level regex validation is required.
**Prevention:** Use regex constraints directly in route definitions (e.g., `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) to whitelist safe parameter characters.
