
## 2024-06-08 - Extraneous Database Queries Before Redirects/Renders
**Learning:** Found instances where expensive database queries (like `findAll()` and `count()`) were executed immediately before a `res.redirect()` or `res.render()` without the data ever being used. Additionally, older code incorrectly passes callbacks to Promise-based Sequelize methods (e.g., `count({}, function(result){...})`), which act as pure unhandled overhead.
**Action:** Always verify if data fetched immediately prior to a route response is actually used in that response. If not, remove the queries to eliminate unnecessary database load and reduce request latency.
