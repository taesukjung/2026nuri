
## 2025-03-31 - [FindAndCountAll vs FindAll in Unpaginated Endpoints]
**Learning:** Using Sequelize's `findAndCountAll` is wasteful if the total record count is ignored (e.g., when an endpoint only utilizes and returns `result.rows`). It executes a `SELECT COUNT(*)` query alongside the `SELECT` query, causing an unnecessary database performance hit.
**Action:** When a route handler ignores the total count and only returns the fetched data array (such as in `/getContent` endpoints that just grab one row by `b_id`), use `findAll` instead. Remember to change `result.rows` to `result`, as `findAll` directly returns the array payload rather than an object.
