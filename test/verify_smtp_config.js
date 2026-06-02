const assert = require('assert');
const nodemailer = require('nodemailer');

const originalCreateTransport = nodemailer.createTransport;
let transportConfig = null;

nodemailer.createTransport = (config) => {
  transportConfig = config;
  return originalCreateTransport(config);
};

// Set mock environment variables
process.env.SMTP_HOST = 'test.host.com';
process.env.SMTP_PORT = '123';
process.env.SMTP_USER = 'test_user';
process.env.SMTP_PASS = 'test_pass';

// Require to trigger the config creation
require('../routes/mailController');

try {
  assert.strictEqual(transportConfig.host, 'test.host.com');
  assert.strictEqual(transportConfig.port, '123');
  assert.strictEqual(transportConfig.auth.user, 'test_user');
  assert.strictEqual(transportConfig.auth.pass, 'test_pass');
  console.log('SMTP config verification passed!');
} catch (e) {
  console.error('SMTP config verification failed:', e);
  process.exit(1);
}
