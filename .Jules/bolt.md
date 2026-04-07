## 2024-05-23 - Unnecessary COUNT(*) overhead in /getContent routes
**Learning:** Using Sequelize's `findAndCountAll` in endpoints that only return the result records (`result.rows`) is a performance anti-pattern. It unnecessarily executes a `SELECT COUNT(*)` query alongside the standard `SELECT` query, creating database overhead for unused data.
**Action:** Always verify if the total count is actually needed by the response payload. If only the records are required, use `findAll` and map the response payload to `result` instead of `result.rows` to avoid the database cost.
