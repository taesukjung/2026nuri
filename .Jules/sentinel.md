## 2024-06-05 - Hardcoded SMTP Credentials
**Vulnerability:** SMTP server credentials (host, port, user, password) and sender address were hardcoded directly in `routes/mailController.js`.
**Learning:** Hardcoded secrets in version control expose the infrastructure to compromise, especially if the repository is made public or accessed by unauthorized users. Even fallback values can be risky.
**Prevention:** Always use environment variables (`process.env`) to supply sensitive configuration and credentials to the application at runtime. Never hardcode secrets in source code.
