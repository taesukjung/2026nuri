## 2024-05-18 - Hardcoded Configuration Secrets Pattern
**Vulnerability:** Hardcoded DB credentials in `config/config.json`.
**Learning:** This codebase has a recurring pattern of committing hardcoded credentials. The standard configuration loading in `models/index.js` did not support environment variable overrides for passwords by default.
**Prevention:** Always use `process.env.DB_PASSWORD || config.password` in Sequelize initialization and maintain `PLACEHOLDER_PASSWORD` in `config/config.json` to prevent accidental credential exposure in future merges.
