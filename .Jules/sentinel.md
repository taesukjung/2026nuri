## 2024-05-10 - Hardcoded SMTP Credentials
**Vulnerability:** Hardcoded SMTP credentials and configuration in `routes/mailController.js`.
**Learning:** Hardcoded credentials can lead to unauthorized access to the email server and potential spam or phishing campaigns sent from the application's domain. The memory states: "Ensure modifications to SMTP credentials and sender address in `routes/mailController.js` exclusively use environment variables (`process.env.SMTP_HOST`, `process.env.SMTP_PORT`, `process.env.SMTP_USER`, `process.env.SMTP_PASS`). Never use hardcoded secrets."
**Prevention:** Use environment variables for all sensitive configuration and secrets.
