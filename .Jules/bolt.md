## 2025-04-05 - Remove Unused Database Queries Before Redirects
**Learning:** Executing database queries like `findAll()` or `count()` immediately before `res.redirect()` or `res.render()` without passing the fetched data to the view is an O(N) bottleneck that slows down insert/update routes.
**Action:** Always verify if fetched database results are actually utilized in the subsequent render/redirect payload. If not, remove the extraneous queries to eliminate unnecessary database load.
