## 2024-05-24 - [Remove Unused Queries Before Redirect/Render]
**Learning:** Found legacy code passing callbacks to promise-based Sequelize methods (like `count({}, cb)`) and executing expensive `findAll()` or `count()` queries immediately before `res.redirect()` or `res.render()` without utilizing the fetched data. This is pure overhead.
**Action:** Always verify if fetched data is actually used in the response. Remove extraneous queries from route controllers to save database overhead, especially before redirects.
