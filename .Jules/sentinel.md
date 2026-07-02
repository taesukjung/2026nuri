## 2024-07-02 - Prevent Path Traversal in Dynamic Routes
**Vulnerability:** Unsanitized URL parameters (`/:dir/:file`) were passed directly to `res.render()`, enabling Local File Inclusion (LFI) via path traversal techniques (e.g., `..%2f`).
**Learning:** Dynamic view rendering in Express is highly susceptible to LFI if route parameters are treated as safe. Relying purely on Express's default router behavior without strict parameter validation is a critical security gap.
**Prevention:** Always enforce strict route-level regex constraints (e.g., `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)`) on dynamic parameters that are used to construct file paths or resolve views.
