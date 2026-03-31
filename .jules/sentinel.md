## YYYY-MM-DD - Fix Plaintext Password Comparison
**Vulnerability:** The application compares user-provided passwords with stored database passwords in plain text in `routes/authController.js` (`record.w_passwd == req.body.w_passwd`).
**Learning:** Comparing plaintext passwords exposes user credentials if the database is ever compromised. The codebase didn't appear to hash passwords on creation, leaving the app vulnerable.
**Prevention:** Always use a secure hashing algorithm (e.g., bcrypt) when storing and verifying passwords. Do not store plain text passwords in the database.
## 2024-05-24 - Fix Local File Inclusion in Express res.render
**Vulnerability:** Path traversal (LFI) via unvalidated user input (`req.params.dir`, `req.params.file`) passed directly to `res.render()` in dynamic routes.
**Learning:** Express's `res.render()` allows rendering arbitrary files outside the views directory if path traversal characters (`../`) are injected via URL encoding, exposing server files.
**Prevention:** Always strictly validate user input against alphanumeric regex patterns (e.g., `/^[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)?$/`) before interpolating it into file paths or template rendering functions.
