## 2024-05-30 - Removing Redundant Queries Before Redirect/Render
**Learning:** Executing database queries like `findAll()` or `count()` with obsolete callback patterns right before `res.redirect()` or `res.render()` without utilizing the fetched data creates a severe performance bottleneck and unnecessary DB load.
**Action:** Always ensure that any queries executed in route controllers are actually consumed by the view or response, and remove extraneous queries to optimize latency.
