## 2024-05-23 - Remove Hardcoded SMTP Credentials
**Vulnerability:** Hardcoded SMTP credentials and host information in `routes/mailController.js`.
**Learning:** Hardcoding sensitive information in source code exposes it to anyone with read access to the repository, leading to potential unauthorized access and compromise of the email infrastructure.
**Prevention:** Use environment variables for all sensitive configuration and secrets.
