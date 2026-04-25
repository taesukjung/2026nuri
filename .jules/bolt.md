## 2024-05-20 - Remove Redundant Database Queries Before View Response
**Learning:** Executing database queries like `findAll()` or `count()` immediately before `res.redirect()` or `res.render()` without passing the fetched data to the view creates an O(N) memory and performance bottleneck. Un-awaited background queries like `.count()` also consume connections pointlessly.
**Action:** Always verify fetched data is actually being used by the view or response, and remove extraneous queries from route controllers.
