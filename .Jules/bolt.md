## 2024-05-24 - Unnecessary findAndCountAll Overhead
**Learning:** Using `findAndCountAll` when only fetching specific records by ID executes a redundant `SELECT COUNT(*)` query, adding unnecessary database overhead.
**Action:** Replace `findAndCountAll` with `findAll` when the total count is unused, and update the response payload mapping appropriately (`result` instead of `result.rows`).
