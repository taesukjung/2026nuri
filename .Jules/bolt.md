## 2024-06-24 - Remove unnecessary queries after creation
**Learning:** Some controller routes contain dead `.count()` or `.findAll()` queries after `create()` which discard their results and use non-promise callbacks, just before redirecting or rendering. This adds pure database overhead.
**Action:** Always check `create()`, `update()`, and `delete()` routes to ensure they aren't firing redundant read queries before responding.
