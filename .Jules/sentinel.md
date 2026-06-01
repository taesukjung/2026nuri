## 2024-05-24 - Fix Timing Attack Vulnerability in authController.js
**Vulnerability:** Insecure `==` string comparison in password authentication (`w_passwd == req.body.w_passwd`) enables timing attacks.
**Learning:** Node.js's string comparison operators short-circuit, allowing attackers to guess passwords character-by-character based on response time. Must explicitly type-check user input (`req.body.w_passwd`) as string before converting to Buffer to avoid `TypeError`.
**Prevention:** Strictly use `crypto.timingSafeEqual` for all password and secret comparisons. Ensure `Buffer` lengths match and explicitly validate input types before comparison.
