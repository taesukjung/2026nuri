## 2024-05-15 - Removed redundant database queries before redirects
**Learning:** Performing database queries like `findAll()` or `count()` immediately before a redirect or render, without actually using the returned data in the response, introduces a significant performance bottleneck by tying up database resources and delaying the HTTP response unnecessarily.
**Action:** Always verify that fetched data is used before `res.redirect()` or `res.render()`, and proactively remove extraneous queries from route controllers.
