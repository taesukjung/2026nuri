## 2024-05-24 - Hardcoded SMTP Credentials
**Vulnerability:** Hardcoded SMTP credentials (`admin@nis.co.kr`, `k5s#fscyqB`) were present in `routes/mailController.js`.
**Learning:** Hardcoded secrets persist in the codebase despite previous attempts to remove them, highlighting a regression or incomplete previous fix.
**Prevention:** Use environment variables (`process.env.SMTP_USER`, `process.env.SMTP_PASS`) for all credentials and ensure tests enforce their use.
