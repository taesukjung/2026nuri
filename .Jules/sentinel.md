## 2024-05-19 - Removed Hardcoded SMTP Credentials
**Vulnerability:** Hardcoded SMTP credentials and host configuration in the `routes/mailController.js` file exposing sensitive access.
**Learning:** Hardcoded credentials should never be committed to source code or act as fallbacks.
**Prevention:** Use environment variables such as `process.env.SMTP_HOST`, `process.env.SMTP_USER`, and `process.env.SMTP_PASS` to inject configuration securely via the deployment platform.
