
## 2024-04-30 - Remove Unawaited DB Queries Before Redirect
**Learning:** Executing database queries like `findAll()` or `count()` immediately before `res.redirect()` or `res.render()` without passing the fetched data to the view creates an O(N) memory and performance bottleneck, while unawaited queries consume connection pool resources.
**Action:** Always verify fetched data is actually being used by the view or response, and remove extraneous queries from route controllers to reduce response latency and background DB contention.
