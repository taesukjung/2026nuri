## 2024-05-28 - Extraneous Queries Before Redirect/Render
**Learning:** Older controller code in this app executes database queries like `findAll()` or `count()` with dummy callbacks immediately before `res.redirect()` or `res.render()` without utilizing the fetched data. This blocks the response and creates a performance bottleneck (unnecessary DB overhead).
**Action:** Always verify if fetched data is actually used in the view/response. Remove extraneous queries from route controllers before redirect or render.
