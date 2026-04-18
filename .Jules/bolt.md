## 2024-05-23 - Extraneous DB Queries Before Redirects
**Learning:** Executing database queries like `findAll()` or `count()` immediately before `res.redirect()` or `res.render()` without passing the fetched data to the view creates an O(N) memory and performance bottleneck. Unawaited queries (like `.count()`) don't block response but consume DB connections, while awaited queries (like `.findAll()`) significantly reduce measurable response latency.
**Action:** Always verify fetched data is actually being used by the view or response. Remove extraneous queries from route controllers.
