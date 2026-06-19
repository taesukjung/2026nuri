## 2024-06-19 - Removed extraneous database queries before response
**Learning:** Found older controller code executing database queries like `findAll()` or `count()` immediately before `res.redirect()` or `res.render()` without utilizing the fetched data in the response, creating a performance bottleneck. Additionally, these used callbacks on Promise-based Sequelize methods which fail silently.
**Action:** Always verify if fetched data is actually used. If a database query is executed before redirect/render but its results are discarded, remove the query entirely to save DB overhead.
