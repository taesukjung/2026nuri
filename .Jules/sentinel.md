## 2024-05-21 - Remove Hardcoded SMTP Credentials
**Vulnerability:** Found hardcoded SMTP credentials (`admin@nis.co.kr` / `k5s#fscyqB`) directly embedded in `routes/mailController.js`.
**Learning:** Hardcoding credentials in version control exposes the system to compromise if the repository is ever accessible. These must always be injected at runtime using environment variables.
**Prevention:** Always use `process.env` for accessing secrets and never commit passwords to the repository, avoiding even fallback strings.
