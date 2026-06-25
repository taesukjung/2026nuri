## 2024-06-25 - Unnecessary Queries Before Redirects
**Learning:** Found a codebase-specific anti-pattern where expensive DB queries (`count()`, `findAll()`) are executed immediately before a `res.redirect()` or `res.render()` without the data being utilized in the view. Furthermore, these older `count()` calls use deprecated callbacks that may fail silently.
**Action:** When working on controller routes, always verify that fetched data is actually passed to the rendering engine or response. If not, safely remove the queries to prevent DB overhead.
