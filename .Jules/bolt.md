## 2024-05-31 - Redundant Queries Before Redirects/Renders
**Learning:** Executing database queries like `findAll()` or `count()` immediately before `res.redirect()` or `res.render()` without utilizing the fetched data in the response creates a performance bottleneck. Also, older controller code incorrectly passes callbacks to Promise-based Sequelize methods, turning them into pure overhead.
**Action:** Always verify that fetched data is actually used in the response. Remove extraneous queries from route controllers and ensure Promise chains are correctly handled.
