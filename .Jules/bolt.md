## 2024-06-25 - [Redundant Database Queries Before Redirection]
**Learning:** Found instances where expensive database queries (like `findAll()` without limits or `count()`) were executed immediately before a `res.redirect()` or `res.render()`, with the fetched data completely unused. This creates severe performance bottlenecks on write operations.
**Action:** Always verify that fetched data is actively consumed in the HTTP response. Remove extraneous queries from route controllers to improve API throughput.
