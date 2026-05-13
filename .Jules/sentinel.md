## 2024-05-13 - Remove Hardcoded SMTP Credentials
**Vulnerability:** Hardcoded SMTP credentials (host, port, user, password) were found in `routes/mailController.js`.
**Learning:** Secrets should never be committed to source control as they can be easily extracted by anyone with read access to the repository, leading to unauthorized mail sending or account takeover.
**Prevention:** Use environment variables (e.g., `process.env.SMTP_USER`) to provide secrets to the application at runtime.
