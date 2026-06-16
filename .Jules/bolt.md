## 2024-06-16 - Extraneous DB Queries & Callback Anti-Pattern
**Learning:** Older controller code passes callbacks to Promise-based Sequelize methods (e.g., `count()`), creating silent overhead, and executes `findAll()` before redirects without using the fetched data. `findAndCountAll` is also used where only rows are needed.
**Action:** Remove extraneous database queries prior to redirects/renders, and refactor `findAndCountAll` to `findAll` where counts are unused.
