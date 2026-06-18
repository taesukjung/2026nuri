## 2024-05-23 - Hardcoded SMTP Credentials in Source Code
**Vulnerability:** SMTP credentials (host, port, user, pass) and the sender email address were hardcoded directly in `routes/mailController.js`.
**Learning:** Hardcoding sensitive information in source code exposes it to anyone who has access to the repository, leading to potential unauthorized access and misuse of the email service. Even fallback values should be avoided to prevent accidental leakage.
**Prevention:** Always use environment variables (`process.env`) to configure sensitive credentials and settings.
