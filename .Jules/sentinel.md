## 2024-05-24 - Remove hardcoded DB and SMTP credentials
**Vulnerability:** Hardcoded database and SMTP passwords were found in `config/config.json` and `routes/mailController.js`.
**Learning:** Hardcoding secrets directly into codebase or config files exposes them to unauthorized access.
**Prevention:** Use environment variables (e.g., `process.env.DB_PASSWORD`, `process.env.SMTP_PASS`) to inject secrets at runtime, and replace hardcoded values with `PLACEHOLDER_PASSWORD`.
