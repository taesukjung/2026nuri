## 2024-05-24 - Sequelize Performance Anti-Patterns
**Learning:** Executing database queries like `findAll()` or `count()` immediately before `res.redirect()` or `res.render()` without utilizing the fetched data in the response creates a performance bottleneck. Also, using `findAndCountAll()` when only the `.rows` property is used in the response adds unnecessary database overhead from the COUNT query.
**Action:** Always verify fetched data is actually used in the response view. Remove extraneous queries from route controllers and prefer `findAll()` when the count is not needed.
