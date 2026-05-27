## 2026-02-10 - Hardcoded SMTP Credentials
**Vulnerability:** SMTP server credentials (host, port, user, and password) were hardcoded directly in `routes/mailController.js`.
**Learning:** Hardcoded credentials can be exposed if source code is leaked, leading to unauthorized mail server access.
**Prevention:** Always use environment variables for sensitive configuration and never hardcode fallback values.
