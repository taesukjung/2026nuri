## 2026-04-13 - Remove Hardcoded Database Credentials
**Vulnerability:** Hardcoded plaintext database passwords were found in `config/config.json` and directly passed to Sequelize in `models/index.js`.
**Learning:** Hardcoding credentials in version control is a recurring pattern here. The environment variable fallback was completely missing in the manual initialization branch of the Sequelize setup.
**Prevention:** Always use environment variables for sensitive credentials (e.g., `process.env.DB_PASSWORD`) and commit only placeholder values (`PLACEHOLDER_PASSWORD`) to source control.
