## 2024-05-07 - Refactoring findAndCountAll to findAll
**Learning:** Refactoring `findAndCountAll` to `findAll` to eliminate unused COUNT query overhead requires updating the result mapping payload, because `findAll` directly returns the array (`result`) whereas `findAndCountAll` returns an object where the array is stored in `.rows` (`result.rows`).
**Action:** When swapping these ORM methods in Sequelize, thoroughly search the `.then()` callback to replace any references to `result.rows` with `result` directly.
