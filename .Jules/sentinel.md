## 2024-04-06 - Hardcoded Database Credentials
**Vulnerability:** Hardcoded production database credentials were found in `config/config.json`.
**Learning:** Hardcoded credentials have a history of recurring in this codebase and represent a critical security risk.
**Prevention:** Replaced with `PLACEHOLDER_PASSWORD` and updated `models/index.js` to prioritize `process.env.DB_PASSWORD || config.password` to ensure externalized configuration.
