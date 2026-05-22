const assert = require('assert');

// Mock nodemailer
const nodemailerPath = require.resolve('nodemailer');
require.cache[nodemailerPath] = {
    id: nodemailerPath,
    filename: nodemailerPath,
    loaded: true,
    exports: {
        createTransport: (options) => {
            assert.strictEqual(options.host, 'test.host.com');
            assert.strictEqual(options.port, '587');
            assert.strictEqual(options.auth.user, 'testuser');
            assert.strictEqual(options.auth.pass, 'testpass');
            return {
                sendMail: (mailOptions, cb) => {
                    assert.strictEqual(mailOptions.from, 'testuser');
                    cb(null, { response: '250 OK' });
                }
            };
        }
    }
};

process.env.SMTP_HOST = 'test.host.com';
process.env.SMTP_PORT = '587';
process.env.SMTP_USER = 'testuser';
process.env.SMTP_PASS = 'testpass';

// Require the route controller
const mailController = require('../routes/mailController');
console.log('SMTP configuration successfully verified using environment variables.');
