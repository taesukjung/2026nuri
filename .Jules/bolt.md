## 2024-05-10 - Refactoring findAndCountAll to findAll
**Learning:** Using Sequelize's findAndCountAll executes a COUNT query in addition to the data fetch. When retrieving data without pagination, this creates unnecessary overhead.
**Action:** Always use findAll or findOne when the total count is not needed, and map the response correctly since findAll returns the array directly instead of an object.
