## 2024-05-11 - Remove Hardcoded SMTP Credentials
**Vulnerability:** SMTP credentials (host, port, user, password) were hardcoded directly in `routes/mailController.js`.
**Learning:** Hardcoding credentials creates a critical vulnerability, especially when the repository might be accessible to many. We must load secrets directly from the environment without fallback values.
**Prevention:** Always use environment variables (e.g., `process.env.SMTP_HOST`, `process.env.SMTP_PASS`) for configuration and secrets, and enforce reviews for any hardcoded strings.
