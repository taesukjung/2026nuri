const assert = require('assert');
const nodemailer = require('nodemailer');

let transportConfig = null;
nodemailer.createTransport = function(config) {
    transportConfig = config;
    return {
        sendMail: function(options, callback) {
            callback(null, { response: 'mock' });
        }
    };
};

const mailController = require('../routes/mailController');

assert.strictEqual(transportConfig.host, process.env.SMTP_HOST, 'SMTP_HOST mismatch');
assert.strictEqual(transportConfig.port, process.env.SMTP_PORT, 'SMTP_PORT mismatch');
assert.strictEqual(transportConfig.auth.user, process.env.SMTP_USER, 'SMTP_USER mismatch');
assert.strictEqual(transportConfig.auth.pass, process.env.SMTP_PASS, 'SMTP_PASS mismatch');
console.log('SMTP config verification passed.');
