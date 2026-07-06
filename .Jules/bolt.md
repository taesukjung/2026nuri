## 2024-07-06 - Remove unused Sequelize queries before redirect/render
**Learning:** Executing database queries like `findAll()` or `count()` immediately before `res.redirect()` or `res.render()` without utilizing the fetched data creates a performance bottleneck. Also, passing callbacks to Promise-based Sequelize methods causes the query to fail silently.
**Action:** Remove unutilized database queries entirely to eliminate unnecessary database overhead and speed up the request lifecycle.
