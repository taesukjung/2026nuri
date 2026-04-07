## 2024-04-07 - Remove Hardcoded SMTP Credentials
**Vulnerability:** Hardcoded SMTP credentials (`admin@nis.co.kr` and the password) were present in `routes/mailController.js`.
**Learning:** Hardcoding credentials in source code exposes sensitive information to anyone with read access to the repository, leading to potential unauthorized use of the mail server.
**Prevention:** Use environment variables (e.g., `process.env.SMTP_USER`, `process.env.SMTP_PASS`) to manage credentials dynamically, ensuring they are injected at runtime rather than stored in the codebase.
