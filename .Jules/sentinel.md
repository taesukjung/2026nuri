## 2024-05-23 - Removed Hardcoded DB Credentials
**Vulnerability:** Hardcoded plaintext database passwords (`nisww#@1`) were found in `config/config.json`.
**Learning:** The application config was directly reading credentials from a JSON file included in version control, exposing sensitive connection details.
**Prevention:** Extracted the password to use `process.env.DB_PASSWORD` in `models/index.js` and replaced the value in `config/config.json` with `PLACEHOLDER_PASSWORD`. Environment variables should strictly be used for secrets.
