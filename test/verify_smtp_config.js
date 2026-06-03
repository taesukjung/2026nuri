const assert = require('assert');
const nodemailer = require('nodemailer');

// Mock nodemailer
nodemailer.createTransport = function(config) {
    assert.strictEqual(config.host, 'test.host');
    assert.strictEqual(config.port, '123');
    assert.strictEqual(config.auth.user, 'testuser');
    assert.strictEqual(config.auth.pass, 'testpass');

    return {
        sendMail: function(options, cb) {
            cb(null, {response: 'test'});
        }
    }
}

process.env.SMTP_HOST = 'test.host';
process.env.SMTP_PORT = '123';
process.env.SMTP_USER = 'testuser';
process.env.SMTP_PASS = 'testpass';

require('../routes/mailController.js');
console.log('SMTP configuration verified successfully!');
