## 2024-05-15 - Fix plaintext password timing attack
**Vulnerability:** Passwords in `routes/authController.js` are currently stored as plaintext and compared using `==`, leaving them vulnerable to timing attacks.
**Learning:** Comparing string lengths can lead to `TypeError` exceptions because string length (UTF-16 code units) does not always equal byte length. Variables like `req.body.w_passwd` must be explicitly type-checked (e.g., `typeof req.body.w_passwd === 'string'`) before `Buffer.from()` conversion.
**Prevention:** Use `crypto.timingSafeEqual(bufA, bufB)` and always compare the byte lengths of the generated Buffers (`bufA.length === bufB.length`), not the lengths of the original strings.
