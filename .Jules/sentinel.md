## 2024-06-04 - [Hardcoded SMTP Credentials]
**Vulnerability:** Hardcoded SMTP host, port, user, and password in `routes/mailController.js`.
**Learning:** Hardcoded credentials can lead to unauthorized email sending and system compromise if source code is exposed.
**Prevention:** Always use environment variables for sensitive configuration like SMTP credentials.
