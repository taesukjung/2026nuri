
## 2024-05-18 - Redundant Database Queries before Redirects
**Learning:** In routes that perform inserts or updates (like `/insert` in `bbsController.js` and `refController.js`), there is an anti-pattern of executing expensive O(N) operations like `findAll` or `count` merely for console logging or seemingly copied-and-pasted logic, before immediately discarding the results and executing `res.redirect()` or `res.render()`.
**Action:** Always verify if database queries fetched immediately before a redirect or render are actually passed to the view or explicitly required for side effects. If not, remove them to save memory allocation and unnecessary database round trips.
