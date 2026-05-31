## 2024-05-31 - Fix Timing Attack Vulnerability in Password Comparison
**Vulnerability:** The application used a simple equality check (`==`) to compare passwords, which is susceptible to timing attacks, and lacked type checking on user input, which could lead to a `TypeError` crash.
**Learning:** Security comparisons for secrets must always use constant-time operations (e.g., `crypto.timingSafeEqual`), and user input must be strictly type-checked before buffer conversion.
**Prevention:** Use `crypto.timingSafeEqual` for all secret comparisons and ensure robust input type validation (e.g., `typeof password === 'string'`) before processing.
