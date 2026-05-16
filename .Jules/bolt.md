## 2024-05-16 - Extraneous Queries Before Redirect/Render
**Learning:** Executing database queries like `findAll()` or `count()` immediately before `res.redirect()` or `res.render()` without utilizing the fetched data in the response creates a major performance bottleneck by pointlessly tying up database resources.
**Action:** Always verify that fetched data is actually used in the response; if not, remove the extraneous queries from route controllers.
