const assert = require('assert');
const nodemailer = require('nodemailer');

// Mock nodemailer.createTransport
let transportConfig = null;
nodemailer.createTransport = function(config) {
    transportConfig = config;
    return {
        sendMail: (options, cb) => cb(null, { response: 'mocked' })
    };
};

// Set environment variables
process.env.SMTP_HOST = 'mock-host.com';
process.env.SMTP_PORT = '587';
process.env.SMTP_USER = 'mock@example.com';
process.env.SMTP_PASS = 'mockpass';

// Require the route which will initialize the transport
const mailController = require('../routes/mailController');

// Verify
assert.strictEqual(transportConfig.host, 'mock-host.com');
assert.strictEqual(transportConfig.port, '587');
assert.strictEqual(transportConfig.auth.user, 'mock@example.com');
assert.strictEqual(transportConfig.auth.pass, 'mockpass');

console.log("SMTP configuration verified successfully.");
