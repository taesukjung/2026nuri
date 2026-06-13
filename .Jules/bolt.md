## 2024-05-24 - Remove unused database queries before redirects/renders
**Learning:** Executing database queries like `findAll()` or `count()` immediately before `res.redirect()` or `res.render()` without utilizing the fetched data in the response creates a performance bottleneck. Older controller code incorrectly passes callbacks to Promise-based Sequelize methods (e.g., `tbl_bbs.count({}, function(result){...})`), failing silently.
**Action:** Always verify fetched data is used. Remove extraneous queries from route controllers and ensure Promise chains are correctly implemented.
