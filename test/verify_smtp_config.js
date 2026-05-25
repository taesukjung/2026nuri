const assert = require('assert');

// Mock nodemailer
const nodemailerPath = require.resolve('nodemailer');
require.cache[nodemailerPath] = {
    id: nodemailerPath,
    filename: nodemailerPath,
    loaded: true,
    exports: {
        createTransport: function(options) {
            assert.strictEqual(options.host, 'test.host.com');
            assert.strictEqual(options.port, '123');
            assert.strictEqual(options.auth.user, 'testuser');
            assert.strictEqual(options.auth.pass, 'testpass');
            console.log("SMTP configuration successfully verified.");
            return {
                sendMail: function(mailOptions, cb) {}
            };
        }
    }
};

process.env.SMTP_HOST = 'test.host.com';
process.env.SMTP_PORT = '123';
process.env.SMTP_USER = 'testuser';
process.env.SMTP_PASS = 'testpass';

require('../routes/mailController.js');
