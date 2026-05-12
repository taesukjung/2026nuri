## 2024-05-12 - Redundant Queries Before Redirect/Render
**Learning:** Executing database queries like `findAll()` or `count()` immediately before `res.redirect()` or `res.render()` without utilizing the fetched data in the response creates a performance bottleneck (wastes database roundtrips).
**Action:** Always verify fetched data is actually used. Remove extraneous queries from route controllers to save db roundtrips.
