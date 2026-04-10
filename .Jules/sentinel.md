## 2024-05-24 - [CRITICAL] Fix Recurring Hardcoded Secrets
**Vulnerability:** Hardcoded database and SMTP credentials were found in config/config.json and routes/mailController.js.
**Learning:** Hardcoded credentials have a history of recurring in this codebase. They bypass environment-specific configurations and pose a critical security risk if source code is exposed.
**Prevention:** Strictly enforce the use of environment variables (e.g., process.env.DB_PASSWORD, process.env.SMTP_PASS) and dummy placeholders (e.g., PLACEHOLDER_PASSWORD) for all configuration templates. Tests must never assert against the actual secrets.
