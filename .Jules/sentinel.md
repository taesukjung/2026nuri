## 2026-04-03 - Prevent Recurring Hardcoded Secrets
**Vulnerability:** Hardcoded SMTP and DB credentials were reintroduced into the codebase despite prior fixes.
**Learning:** Secrets keep reappearing in `routes/mailController.js` and `config/config.json` due to regressions in merges.
**Prevention:** Emphasize using `process.env` fallbacks in code and `PLACEHOLDER_PASSWORD` in config files during PR reviews.
