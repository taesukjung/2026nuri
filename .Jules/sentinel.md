## 2024-05-18 - Prevent Hardcoded SMTP Credentials
**Vulnerability:** Found hardcoded email credentials (username, password, host) in `routes/mailController.js`.
**Learning:** Hardcoding credentials makes them vulnerable to exposure if source code is leaked, violating the principle of least privilege.
**Prevention:** Always use `process.env` for all secrets and configure them exclusively via the deployment environment configuration (e.g., render.yaml).
