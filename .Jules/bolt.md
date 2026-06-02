## 2024-06-02 - Remove extraneous queries before redirect/render
**Learning:** Executing database queries like `findAll()` or `count()` immediately before `res.redirect()` or `res.render()` without utilizing the fetched data in the response creates a performance bottleneck. In addition, older controller code incorrectly passed callbacks to Promise-based Sequelize methods (e.g., `tbl_bbs.count({}, function(result){...})`), which failed silently and made the queries pure overhead.
**Action:** Verify fetched data is actually used and remove extraneous queries from route controllers.
