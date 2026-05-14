## 2024-05-14 - Removed redundant queries before redirect
**Learning:** Executing database queries like `findAll()` or `count()` immediately before `res.redirect()` or `res.render()` without utilizing the fetched data in the response creates a performance bottleneck.
**Action:** Always verify fetched data is used and remove extraneous queries from route controllers.
