## 2024-05-20 - Fix Type Confusion and Timing Attack in Admin Auth
**Vulnerability:** The admin authentication check in `routes/authController.js` compared the database password with user input using `==` (`record.w_passwd == req.body.w_passwd`). This allows type confusion attacks (if user provides an object with `toString`) and is vulnerable to timing attacks.
**Learning:** Using abstract equality (`==`) or strict equality (`===`) for secrets exposes the application to timing attacks, and accepting unsanitized input (`req.body.w_passwd`) as the RHS of comparison allows malicious type coercion.
**Prevention:** Always enforce strict type checking (e.g., `typeof password === 'string'`) and strictly use `crypto.timingSafeEqual` with Buffers for secret comparisons.
