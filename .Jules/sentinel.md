## 2024-06-03 - [Hardcoded SMTP Credentials]
**Vulnerability:** Hardcoded SMTP server credentials (including password) and sender email were found directly in `routes/mailController.js`.
**Learning:** Storing secrets like SMTP credentials in source code exposes them to anyone with repository access. Even if not pushed to a public repository, it compromises the principle of least privilege.
**Prevention:** Always use environment variables for sensitive configuration details. E.g., `process.env.SMTP_USER` and `process.env.SMTP_PASS`.
