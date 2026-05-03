## 2024-05-19 - Removed Unused Queries
**Learning:** Found an anti-pattern in the codebase where unused counts or unused result records from `findAll` are fetched immediately before a route redirects or renders, specifically in the insert controllers (`routes/refController.js` and `routes/bbsController.js`).
**Action:** Always verify if fetched queries are actually passed to rendering layers or responses. If unused, prune them. Removed unused `count` and `findAll` before `res.redirect()` and `res.render()` responses.
