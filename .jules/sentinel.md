## 2025-02-15 - Dynamic View Route Directory Traversal (LFI)
**Vulnerability:** Unsanitized path variables mapped directly to Express `res.render(dir + '/' + file)` in wildcard routes (`routes/move.js`, `routes/enMove.js`), permitting Path Traversal / Local File Inclusion (LFI).
**Learning:** In standard Express view routing, failing to implement strict parameter validation on user-controlled router parameters before interpolation in template resolution methods (`res.render`) compromises server file paths.
**Prevention:** Strictly validate incoming parameters using deterministic Regex (e.g., `^[a-zA-Z0-9_-]+$`) to ensure components match expected formatting and do not contain special traversal characters (`.` or `/`) before executing file-based actions.
