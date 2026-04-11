## 2026-04-11 - Recurring Hardcoded DB Credentials
**Vulnerability:** Hardcoded database and SMTP passwords were found in `config/config.json` and `routes/mailController.js`.
**Learning:** This codebase has a history of reverting to hardcoded credentials (e.g., `nisww#@1` and `k5s#fscyqB`) instead of using externalized configuration, likely due to local development practices overwriting the files.
**Prevention:** Replaced plaintext passwords with `PLACEHOLDER_PASSWORD` and updated files to explicitly prioritize environment variables (e.g., `process.env.DB_PASSWORD || config.password` and `process.env.SMTP_PASS`) to ensure externalized configuration.
