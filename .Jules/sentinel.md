## 2024-06-02 - Remove hardcoded SMTP credentials
**Vulnerability:** Hardcoded SMTP credentials (host, port, username, password) and sender address were present in `routes/mailController.js`.
**Learning:** Storing secrets directly in source code is a critical security risk. It exposes credentials to anyone with access to the repository, leading to potential unauthorized access to the mail server.
**Prevention:** Always use environment variables (`process.env.SMTP_HOST`, etc.) for sensitive configuration and credentials, and manage them securely in the deployment environment.
