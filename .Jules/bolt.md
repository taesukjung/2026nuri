
## 2024-05-04 - Removing unawaited counts and discarded findAlls
**Learning:** Executing database queries like `findAll()` or `count()` immediately before `res.redirect()` or `res.render()` without passing the fetched data to the view creates an O(N) memory and performance bottleneck. Unawaited DB queries consume resources and connections even when results aren't awaited.
**Action:** Always verify fetched data is actually being used by the view or response codebase-wide, and remove extraneous queries from route controllers.
