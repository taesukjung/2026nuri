## 2026-04-01 - Remove Unnecessary Queries Before Redirect
**Learning:** Executing database queries like `findAll()` or `count()` immediately before `res.redirect()` or `res.render()` without passing the fetched data to the view is an O(N) bottleneck in this codebase and should be removed.
**Action:** Remove unnecessary database queries (like `findAll` or `count`) whose results are unused when redirecting.
