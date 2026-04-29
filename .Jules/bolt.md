## 2024-05-15 - Remove Extraneous DB Queries
**Learning:** Executing database queries like `findAll()` or `count()` immediately before a redirect without passing the data creates a severe O(N) memory and performance bottleneck, and non-awaited queries like `count()` cause DB connection contention.
**Action:** Always verify fetched data is actually being used by the view or response codebase-wide, and remove extraneous queries from route controllers.
