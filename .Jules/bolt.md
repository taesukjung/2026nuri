## 2024-07-07 - Sequelize count anti-patterns
**Learning:** Using `count({}, callback)` or `findAndCountAll` when only `.rows` is needed executes unnecessary SQL operations and causes silent failures or performance bottlenecks in this codebase.
**Action:** Remove unutilized `count()` callbacks and replace `findAndCountAll` with `findAll` when pagination metadata (`.count`) is unused.
