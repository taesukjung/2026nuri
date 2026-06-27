## 2024-06-27 - Remove unused database queries
**Learning:** The codebase has a pattern of running unused `count()` and `findAll()` queries right before sending a response or redirecting. Additionally, `findAndCountAll()` is often used when only the `.rows` property is needed, resulting in unnecessary COUNT queries.
**Action:** Always check the response/view to verify if queried data is actually used. Replace `findAndCountAll` with `findAll` when the count is ignored.
