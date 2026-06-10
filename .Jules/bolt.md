## 2024-05-24 - Remove overhead DB queries in express controllers
**Learning:** Executing database queries like `findAll()` or `count()` immediately before `res.redirect()` or `res.render()` without utilizing the fetched data in the response creates a performance bottleneck. Also `findAndCountAll` shouldn't be used when `count` is unused.
**Action:** Always verify fetched data is used and remove extraneous queries from route controllers.
