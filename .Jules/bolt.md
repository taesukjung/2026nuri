
## 2024-07-08 - Avoid findAndCountAll when count is unused
**Learning:** Using Sequelize's findAndCountAll when only the .rows property is used in the response adds unnecessary database overhead from the COUNT query.
**Action:** Use findAll() instead, which directly returns the array of results, avoiding the extra query.
