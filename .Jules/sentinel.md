## 2025-04-02 - Remove hardcoded database credentials
**Vulnerability:** Hardcoded production database credentials (`username`, `password`) were present in `config/config.json`.
**Learning:** Hardcoded credentials in source control present a critical security risk and allow anyone with read access to compromise the database. The credentials likely had a history of recurring due to missing environment variable overrides.
**Prevention:** Always use environment variables (e.g. `process.env.DB_PASSWORD`) for secrets. Use placeholder values in configuration files checked into source control. Added a fallback to `process.env.DB_PASSWORD` in `models/index.js` to ensure the application prefers externalized configuration over placeholders.
