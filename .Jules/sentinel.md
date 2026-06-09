## 2024-06-09 - Hardcoded SMTP Credentials Extracted

**Vulnerability:** SMTP credentials (host, port, user, pass) were hardcoded in `routes/mailController.js` in plaintext.
**Learning:** In older Node.js Express setups without `.env` management out of the box, developers often hardcode credentials during development and accidentally commit them to production.
**Prevention:** Always use `process.env` for sensitive credentials and configure them in the deployment environment (e.g., `render.yaml`), never falling back to hardcoded defaults for secrets.
