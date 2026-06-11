const assert = require('assert');
const nodemailer = require('nodemailer');

nodemailer.createTransport = function(config) {
    assert.strictEqual(config.host, 'mock.host.com');
    assert.strictEqual(config.port, '587');
    assert.strictEqual(config.auth.user, 'mockuser');
    assert.strictEqual(config.auth.pass, 'mockpass');
    console.log('SMTP configuration verified successfully.');
    return {
        sendMail: function() {}
    };
};

process.env.SMTP_HOST = 'mock.host.com';
process.env.SMTP_PORT = '587';
process.env.SMTP_USER = 'mockuser';
process.env.SMTP_PASS = 'mockpass';

require('../routes/mailController');
