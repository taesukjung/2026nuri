
## 2024-05-08 - Redundant Data Fetching Before Redirects
**Learning:** Found a severe performance anti-pattern where full O(N) database queries (`findAll()` and `count()`) were executed immediately before `res.redirect()` and `res.render()` without passing any data to the response, consuming unnecessary DB connections and memory. Also noticed `findAndCountAll()` being used when the count data was discarded.
**Action:** Always verify if fetched data in route controllers is actually passed to views/responses. Remove unused `findAll()`/`count()` entirely, and refactor `findAndCountAll()` to `findAll()` when `result.count` is ignored, adjusting payload access from `result.rows` to `result`.
