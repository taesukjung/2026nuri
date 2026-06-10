## 2024-06-10 - LFI via Express Route Parameters
**Vulnerability:** Critical path traversal vulnerability allowing Local File Inclusion (LFI) via dynamic view routes (`/:dir/:file`) that resolved templates without validation.
**Learning:** Simple middleware path checks or naive parameter usage can be bypassed (e.g. `..%2F..%2F`). Express route regex constraints are required to enforce allowlists at the router level.
**Prevention:** Always use strict regex validation like `/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)` on Express route parameters that resolve to file paths.
