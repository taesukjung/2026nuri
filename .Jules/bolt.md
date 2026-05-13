## 2024-05-13 - Redundant queries before redirects
**Learning:** Performance Anti-Pattern: Executing database queries like `findAll()` or `count()` immediately before `res.redirect()` or `res.render()` without utilizing the fetched data in the response creates a performance bottleneck.
**Action:** Verify fetched data is actually used. Remove extraneous queries from route controllers if they're only serving unused values.
