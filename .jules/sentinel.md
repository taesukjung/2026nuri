## 2024-05-24 - Fix Timing Attack Vulnerability in Auth Controller
**Vulnerability:** The application used standard string equality (`==`) to check plaintext passwords, which is susceptible to timing attacks.
**Learning:** Using `crypto.timingSafeEqual` prevents attackers from inferring valid password characters based on response times. Also, it's crucial to compare the lengths of the generated `Buffer` objects, not the lengths of the source strings, since utf8 string lengths don't always match buffer lengths.
**Prevention:** Always use `crypto.timingSafeEqual` for password or token comparisons, and correctly convert to buffers first.
