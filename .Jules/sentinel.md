## 2024-05-24 - Remove Hardcoded SMTP Credentials
**Vulnerability:** SMTP credentials (including a cleartext password) were hardcoded directly in `routes/mailController.js`.
**Learning:** The application initialized `nodemailer.createTransport` with statically assigned secrets instead of relying on the environment configuration, exposing the email system's authentication to source control.
**Prevention:** Always use environment variables (`process.env.SMTP_HOST`, `process.env.SMTP_PORT`, `process.env.SMTP_USER`, `process.env.SMTP_PASS`) to inject sensitive credentials at runtime, ensuring they are never committed to the repository.
