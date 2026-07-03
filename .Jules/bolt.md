
## 2024-07-03 - Avoid Unnecessary COUNT queries in Sequelize
**Learning:** When fetching data for single records or lists without pagination, using `findAndCountAll()` creates an unnecessary performance bottleneck by executing a `SELECT count(*)` query alongside the data fetch. If the resulting `.count` property is unused (e.g. only accessing `.rows`), the database does extra work for no benefit.
**Action:** Always verify if pagination data (total count) is actually utilized by the client. If only the data rows are needed, use `findAll()` instead of `findAndCountAll()` to reduce database load and eliminate the redundant COUNT query.
