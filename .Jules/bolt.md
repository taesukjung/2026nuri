

## 2026-06-26 - Remove redundant Sequelize queries
**Learning:** Found multiple instances where Sequelize `findAll()` was called just before a `res.redirect()`, throwing away the DB result. Also found `findAndCountAll()` being used when only `.rows` was needed, adding unnecessary COUNT query overhead. Old codebase also used invalid callbacks in Promise-based Sequelize methods (`tbl.count({}, function(result){...})`) which fail to execute or add pure overhead.
**Action:** When reviewing Sequelize code, always ensure DB fetch operations directly serve the response. Replace `findAndCountAll` with `findAll` if `.count` is unused. Remove obsolete callback patterns from Promises.
