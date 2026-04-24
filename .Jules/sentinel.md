## 2024-04-24 - Fix Hardcoded Secrets in Config and Controllers
**Vulnerability:** Hardcoded database and SMTP credentials found in plain text in `config/config.json` and `routes/mailController.js`.
**Learning:** Storing secrets like `pass: 'k5s#fscyqB'` and database passwords in source code exposes them to anyone with repository access. This codebase lacked the discipline to enforce `process.env` loading.
**Prevention:** Always use environment variables (`process.env.DB_PASSWORD` or `process.env.SMTP_PASS`) and config files with placeholder values (`PLACEHOLDER_PASSWORD`). Never commit real credentials.
