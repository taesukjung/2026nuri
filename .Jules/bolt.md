## 2026-06-03 - Extraneous Queries on Redirects/Renders
**Learning:** Older controller code executes database queries like `findAll()` or `count()` immediately before `res.redirect()` or `res.render()` without utilizing the fetched data in the response, creating a performance bottleneck and pure database overhead. Also, `count({}, function(result){...})` uses invalid callbacks for Promise-based Sequelize methods.
**Action:** Always verify that fetched data is actually utilized in the response. Remove extraneous queries from route controllers and avoid passing callbacks to Sequelize methods.
