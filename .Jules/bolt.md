## 2024-06-15 - Removed redundant queries before redirect
**Learning:** Found an anti-pattern where unused `count()` and `findAll()` queries were executing right before a `res.redirect()` or `res.render()`. Also noticed that `count({}, callback)` fails silently or creates pure overhead in promise-based Sequelize versions.
**Action:** Always verify if database queries fetched before a redirect/render are actually utilized in the response. If not, remove them to save DB load and reduce response times.
