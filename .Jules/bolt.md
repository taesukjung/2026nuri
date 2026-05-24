
## 2024-05-24 - Unused DB queries before response
**Learning:** Found instances of database queries (`findAll`, `count`) being executed right before `res.redirect()` or `res.render()` with their results completely discarded, introducing unnecessary overhead. Older code was also using incorrect callback patterns for Sequelize.
**Action:** When working on controllers, check for data fetches immediately preceding a redirect or static render. If the data is unused, safely remove the query.
