
## 2024-05-24 - Extraneous Queries Before Redirects/Renders
**Learning:** Executing database queries like `findAll()` or `count()` immediately before `res.redirect()` or `res.render()` without utilizing the fetched data in the response creates a performance bottleneck.
**Action:** Verify fetched data is used and remove extraneous queries from route controllers.
