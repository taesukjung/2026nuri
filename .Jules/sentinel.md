
## 2024-05-03 - Remove Hardcoded DB and SMTP Credentials
**Vulnerability:** Found hardcoded database credentials in `config/config.json` and SMTP credentials in `routes/mailController.js`.
**Learning:** Hardcoded credentials pattern across different components indicates lack of centralized secret management via environment variables.
**Prevention:** Enforce usage of environment variables (`process.env.DB_PASSWORD`, `process.env.SMTP_PASS`, etc.) over hardcoding, and implement a check during PR review to block hardcoded keys.
