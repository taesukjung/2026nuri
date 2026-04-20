## 2024-04-20 - Remove Hardcoded DB & SMTP Credentials
**Vulnerability:** Hardcoded database and SMTP credentials in `config/config.json` and `routes/mailController.js`.
**Learning:** Hardcoded secrets in source control expose the system to unauthorized access even if the repository is private. Local configuration values should not contain production/sensitive secrets.
**Prevention:** Use environment variables (e.g. `process.env.DB_PASSWORD`, `process.env.SMTP_PASS`) for sensitive credentials and place placeholders in configuration files.