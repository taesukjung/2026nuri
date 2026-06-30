
## 2024-06-30 - Remove Unutilized Database Queries Before Redirects
**Learning:** Executing database queries like `findAll()` or `count()` immediately before `res.redirect()` or `res.render()` without utilizing the fetched data creates a performance bottleneck in Sequelize. Additionally, passing callbacks to Promise-based Sequelize methods causes the query to fail to execute properly or fail silently.
**Action:** Always verify that fetched data is actually utilized before performing database queries. Remove unnecessary queries prior to redirects or renders.
