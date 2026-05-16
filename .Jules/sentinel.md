## 2024-05-16 - Fix Hardcoded SMTP Credentials
**Vulnerability:** Hardcoded SMTP credentials including host, port, username, and password were found in `routes/mailController.js`.
**Learning:** Credentials committed to source code can be easily extracted by unauthorized parties and expose external services (like the mail server) to misuse.
**Prevention:** Always use environment variables for sensitive configuration data and credentials, ensuring they are securely injected by the runtime environment.
