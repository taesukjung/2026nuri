
## 2026-07-05 - Optimize Sequelize queries and unused database calls
**Learning:** Found two anti-patterns in the codebase: executing `findAll()` or `count()` immediately before `res.redirect()` or `res.render()` without utilizing the fetched data, and using `findAndCountAll()` in `/getContent` routes when only `.rows` is needed. Passing callbacks to Promise-based Sequelize methods (like `.count({}, function...)`) causes queries to fail silently.
**Action:** Always verify if queried data is actually used in the response before keeping the query, and use `findAll()` over `findAndCountAll()` if the count is ignored. Use `.then()` chains instead of callbacks for Sequelize methods.
