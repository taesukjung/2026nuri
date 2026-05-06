## 2024-05-06 - Redundant Queries Before Redirects
**Learning:** Executing database queries like `findAll()` or `count()` immediately before `res.redirect()` or `res.render()` without passing the fetched data to the view creates an O(N) memory and performance bottleneck.
**Action:** Always verify fetched data is actually being used by the view or response codebase-wide, and remove extraneous queries from route controllers.
