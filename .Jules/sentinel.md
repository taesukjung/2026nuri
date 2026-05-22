## 2024-05-18 - Remove Hardcoded SMTP Credentials
**Vulnerability:** SMTP credentials (host, port, user, and password `k5s#fscyqB`) were hardcoded in plain text in `routes/mailController.js`.
**Learning:** Hardcoded credentials are a critical security risk as they expose sensitive information in the source code repository, which could be exploited to compromise the email server or send unauthorized emails.
**Prevention:** Use environment variables (e.g., `process.env.SMTP_USER`, `process.env.SMTP_PASS`) to manage sensitive credentials and configurations.
