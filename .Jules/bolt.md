
## 2026-04-14 - Optimize non-paginated fetches by using findAll instead of findAndCountAll
**Learning:** Using `findAndCountAll` for single records or non-paginated lists introduces unnecessary `COUNT` query overhead, creating a performance bottleneck.
**Action:** Replace `findAndCountAll` with `findAll` when pagination is not required, and remember to update the response payload mapping appropriately, as `findAll` returns the array directly (`result`), whereas `findAndCountAll` returns an object (`result.rows`).
