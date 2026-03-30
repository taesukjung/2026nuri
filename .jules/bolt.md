## 2024-05-19 - Removed unnecessary query calls before redirect
**Learning:** Executing database queries like `findAll()` or `count()` immediately before `res.redirect()` or `res.render()` without passing the fetched data to the view is an O(N) bottleneck in this codebase and should be removed.
**Action:** When a controller endpoint merely redirects the user, remove intermediate database calls that are unassigned and unused.
