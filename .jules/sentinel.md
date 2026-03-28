## 2024-05-24 - Hardcoded SMTP Credentials
**Vulnerability:** The codebase had hardcoded SMTP username and password in `routes/mailController.js`.
**Learning:** Hardcoded credentials exposed in source control are a critical vulnerability.
**Prevention:** Use environment variables for all secrets and sensitive configuration values.
