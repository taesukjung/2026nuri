## 2026-04-26 - Unused Database Queries Before Responses
**Learning:** Database queries executed immediately before `res.redirect()` or `res.render()` without passing their results to the view create an O(N) memory and performance bottleneck. Unawaited queries (e.g., `count()`) consume database connections without blocking client response, while awaited queries (e.g., `findAll()`) significantly increase response latency.
**Action:** Always verify that fetched data is actually utilized by the view or response codebase-wide, and remove extraneous queries from route controllers.
