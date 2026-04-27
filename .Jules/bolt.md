## 2024-04-27 - Remove Extraneous Queries Before Redirects/Renders
**Learning:** Database queries executed inside asynchronous `.then()` blocks that are not awaited (e.g., `count()`) or queries where the fetched data is discarded immediately before a redirect/render (e.g., `findAll()`) consume O(N) memory and database connections unnecessarily, causing performance bottlenecks.
**Action:** Always verify fetched data is actually being used by the view or response. Remove extraneous queries from route controllers, especially before `res.redirect()` or `res.render()`.
