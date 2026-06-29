## 2024-06-29 - Sequelize Performance Anti-Patterns
**Learning:** Using `count({}, function(result){...})` callbacks in Sequelize methods causes queries to fail silently or execute without being utilized, while `findAndCountAll` adds unnecessary database overhead when only the `.rows` property is used.
**Action:** Remove unutilized `count()` queries before `res.redirect()` or `res.render()`, and always use `findAll()` instead of `findAndCountAll()` when the count is not actually used in the response.
