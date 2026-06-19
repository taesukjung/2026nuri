## 2024-06-19 - Fix hardcoded SMTP credentials

**Vulnerability:** Hardcoded SMTP credentials and email addresses were found in `routes/mailController.js`.
**Learning:** Hardcoded credentials are a common anti-pattern that can lead to immediate compromise of internal systems if the source code is exposed.
**Prevention:** Always use environment variables (`process.env`) without fallback values for sensitive credentials, ensuring they are injected securely at runtime.
