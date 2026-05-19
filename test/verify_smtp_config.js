const path = require('path');
const assert = require('assert');

let transportCreated = false;
let transportConfig = null;

const nodemailerMock = {
  createTransport: (config) => {
    transportCreated = true;
    transportConfig = config;
    return {
      sendMail: (options, cb) => {
        cb(null, { response: 'mock success' });
      }
    };
  }
};

const nodemailerPath = require.resolve('nodemailer');
require.cache[nodemailerPath] = {
  id: nodemailerPath,
  filename: nodemailerPath,
  loaded: true,
  exports: nodemailerMock
};

process.env.SMTP_HOST = 'test.host.com';
process.env.SMTP_PORT = '587';
process.env.SMTP_USER = 'testuser';
process.env.SMTP_PASS = 'testpass';

const controller = require('../routes/mailController');

assert(transportCreated, "createTransport should have been called");
assert.strictEqual(transportConfig.host, 'test.host.com');
assert.strictEqual(transportConfig.port, '587');
assert.strictEqual(transportConfig.auth.user, 'testuser');
assert.strictEqual(transportConfig.auth.pass, 'testpass');

console.log("SMTP Config test passed!");
