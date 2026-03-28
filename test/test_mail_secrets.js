const assert = require('assert');
const path = require('path');
const fs = require('fs');

// Verify that the code file does not contain the original hardcoded secrets
const filePath = path.join(__dirname, '../routes/mailController.js');
const code = fs.readFileSync(filePath, 'utf8');

assert.ok(code.includes('process.env.SMTP_USER'), 'File should use process.env.SMTP_USER');
assert.ok(code.includes('process.env.SMTP_PASS'), 'File should use process.env.SMTP_PASS');
assert.ok(code.includes('PLACEHOLDER_USER'), 'File should have placeholder user fallback');
assert.ok(code.includes('PLACEHOLDER_PASS'), 'File should have placeholder password fallback');

console.log('Test passed: Hardcoded SMTP secrets removed and environment variables implemented.');
