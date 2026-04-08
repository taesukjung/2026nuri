## 2024-05-24 - Fix Timing Attack in Password Comparison
**Vulnerability:** The application used a simple `==` string comparison for passwords (`record.w_passwd == req.body.w_passwd`), making it vulnerable to timing attacks where an attacker could deduce the password character by character.
**Learning:** String comparisons bail out early on the first mismatched character. When comparing sensitive secrets, this allows for timing side-channels.
**Prevention:** Always use constant-time comparison functions like `crypto.timingSafeEqual` for sensitive strings, and ensure inputs are of equal length and padded appropriately before comparison if needed.
