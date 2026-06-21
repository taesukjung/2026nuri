## 2024-05-18 - Unnecessary COUNT queries with findAndCountAll
**Learning:** Using `findAndCountAll` in Sequelize when only the `.rows` property is used in the response adds unnecessary database overhead from the COUNT query.
**Action:** Use `findAll()` which directly returns the array of results when total count is not needed for pagination.
