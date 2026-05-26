
## 2024-05-26 - Unused Database Queries Before Redirects/Renders
**Learning:** Found older controller code executing Promise-based Sequelize methods like `count()` and `findAll()` immediately before `res.redirect()` or `res.render()`, without utilizing the fetched data. This not only creates database overhead but incorrectly used callbacks for Promises, silently failing or creating pure overhead.
**Action:** Always verify if fetched data is utilized in the response. Remove extraneous queries from route controllers prior to redirect/render to prevent database bottlenecks.
