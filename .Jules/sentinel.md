## 2024-05-23 - Fix timing attack vulnerability in auth logic
**Vulnerability:** Password verification used insecure `==` comparison and lacked type checking on user input (`req.body.w_passwd`).
**Learning:** `==` allows timing attacks as string comparison stops at the first mismatch. Also, passing non-string data (e.g. objects) could lead to crashes when processing buffers.
**Prevention:** Always explicitly check string types for input data and use Node.js `crypto.timingSafeEqual` with Buffers for constant-time comparison of sensitive secrets.
