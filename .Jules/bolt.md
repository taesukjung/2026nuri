## 2024-10-24 - Extraneous Database Queries in Controllers
**Learning:** Executing database queries like `findAll()` or `count()` immediately before `res.redirect()` or `res.render()`, or using `findAndCountAll` when only the row data is used, creates an O(N) memory and performance bottleneck.
**Action:** Always remove extraneous database queries before redirects/renders and use `findAll` instead of `findAndCountAll` when the total record count is ignored.
