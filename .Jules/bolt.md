## 2024-05-19 - Removed extraneous queries before redirect/render
**Learning:** Found instances of `count()` with a callback and `findAll()` queries executing right before a redirect or render without the data being used. Passing callbacks to Sequelize methods fails to resolve properly or just acts as overhead.
**Action:** Always verify if fetched data from `findAll()` or `count()` is actually used in the response before a `redirect()` or `render()`. Remove them to improve response times.
