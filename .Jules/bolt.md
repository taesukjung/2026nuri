## 2024-04-17 - O(N) queries before redirect/render
**Learning:** Executing database queries like `findAll()` or `count()` immediately before `res.redirect()` or `res.render()` without passing the fetched data to the view creates an O(N) memory and performance bottleneck. Unawaited queries in asynchronous `.then()` blocks do not block client response time but still consume database connections and I/O resources.
**Action:** Always verify fetched data is actually being used by the view or response codebase-wide, and remove extraneous queries from route controllers.
