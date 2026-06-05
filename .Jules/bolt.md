## 2024-06-05 - Extraneous DB queries before redirect/render
**Learning:** Executing database queries like `findAll()` or `count()` immediately before `res.redirect()` or `res.render()` without utilizing the fetched data in the response creates a performance bottleneck and wastes DB resources. In older controller code, these queries might also use callbacks with Promise-based Sequelize methods which fail silently.
**Action:** Always verify fetched data is actually used in the response payload. Remove extraneous queries from route controllers to save query overhead.
