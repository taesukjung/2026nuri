## 2024-04-04 - Plaintext Password Comparisons

## 2024-04-04 - Recurring Hardcoded Secrets
**Vulnerability:** Hardcoded SMTP credentials in `routes/mailController.js` and DB credentials in `config/config.json`.
**Learning:** These secrets have a history of recurring in this codebase, likely due to copied code from older environments.
**Prevention:** Always externalize configuration using `process.env` and use `PLACEHOLDER_PASSWORD` in tracked config files. Tests should enforce the presence of environment variable references instead of the absence of secrets.
