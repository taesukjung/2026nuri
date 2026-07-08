## 2024-05-20 - Hardcoded SMTP Credentials
**Vulnerability:** Found hardcoded SMTP host, port, username, and plaintext password in `routes/mailController.js` passed to `nodemailer.createTransport()`.
**Learning:** Email sending logic directly embedded secrets in route controllers instead of externalizing them, exposing sensitive SMTP configurations to all developers.
**Prevention:** Always use `process.env` for sensitive API keys, passwords, and external connection details.
