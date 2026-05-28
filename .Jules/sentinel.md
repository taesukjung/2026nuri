## 2024-05-28 - Hardcoded SMTP Credentials
**Vulnerability:** Hardcoded SMTP credentials (`host`, `port`, `user`, `pass`) in `routes/mailController.js`.
**Learning:** Hardcoding credentials exposes sensitive information to the codebase and could lead to unauthorized email sending.
**Prevention:** Always use environment variables (`process.env`) to store sensitive configuration and secrets.
