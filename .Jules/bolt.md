## 2024-06-12 - Remove Extraneous Database Queries Before Redirects
**Learning:** Found a severe performance anti-pattern where unpaginated database queries (`findAll()`) and `count()` queries were being executed right before a `res.redirect()` or `res.render()`, with the fetched data completely ignored.
**Action:** Always verify that data fetched from the database is actually utilized in the response. If not, safely remove the query to save DB, CPU, and memory overhead.
