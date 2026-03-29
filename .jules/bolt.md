## 2024-05-24 - Wasteful Database Queries before Redirects

**Learning:** There is a performance anti-pattern in the codebase where `findAll()` and `count()` queries are executed immediately before a `res.redirect()` or `res.render()`, despite the fetched data not being passed to the view or used in any meaningful way. Furthermore, endpoints like `GET /getContent` used `findAndCountAll()` even when the total record count is ignored, resulting in an unnecessary `SELECT COUNT(*)` database query.

**Action:** Always verify if fetched data is actually being used by the subsequent response rendering logic. If not, safely remove the query. For single-record or bulk fetch scenarios where the total count is unneeded, strictly use `findAll()` or `findOne()` to prevent performance regression.
