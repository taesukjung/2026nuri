## 2024-05-15 - Hardcoded SMTP Credentials
**Vulnerability:** Hardcoded SMTP credentials and sender address found in `routes/mailController.js`.
**Learning:** Hardcoding credentials exposes sensitive information and prevents environment-specific configuration without modifying code.
**Prevention:** Always use environment variables for credentials and configuration (e.g., `process.env.SMTP_HOST`) and never hardcode fallback values for secrets.
