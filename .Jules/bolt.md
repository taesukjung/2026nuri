## 2024-04-24 - Redundant Database Queries Before Redirects
**Learning:** Found a codebase-specific performance anti-pattern where route controllers execute expensive database queries like `findAll()` or `count()` immediately before `res.redirect()` or `res.render()` without passing the fetched data to the view. This creates an O(N) memory and performance bottleneck as the data is just discarded.
**Action:** Always verify fetched data is actually being used by the view or response codebase-wide, and remove extraneous queries from route controllers.
