
## 2026-05-17 - Remove redundant database queries before redirects/renders
**Learning:** Older controller code in this project incorrectly executes database queries (like `count()` or `findAll()`) immediately before `res.redirect()` or `res.render()` without utilizing the fetched data in the response, sometimes passing callbacks to Promise-based Sequelize methods which is pure overhead.
**Action:** Always verify fetched data is actually used in the view or response, and remove extraneous queries from route controllers.
