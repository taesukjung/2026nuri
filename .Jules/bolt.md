## 2025-02-14 - Unused DB queries before redirect/render
**Learning:** Found an anti-pattern where `.findAll()` and `.count()` were executed immediately before a `res.redirect()` or `res.render()` without the data ever being used. This adds significant database overhead and blocks the response.
**Action:** Always verify that fetched data is actually passed to the view or used in the response. Remove extraneous DB queries from route controllers if the data is unused.
