## 2024-05-20 - Redundant Queries Before Redirects
**Learning:** Executing database queries like `findAll()` or `count()` immediately before `res.redirect()` or `res.render()` without utilizing the fetched data in the response creates a performance bottleneck. Additionally, older controller code incorrectly passes callbacks to Promise-based Sequelize methods (e.g., `count({}, function(){})`), making them pure overhead that fail silently.
**Action:** Always verify fetched data is used in the response and remove extraneous queries from route controllers.
