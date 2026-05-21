const assert = require('assert');

process.env.SMTP_HOST = 'mock';
process.env.SMTP_PORT = '465';
process.env.SMTP_USER = 'mockuser';
process.env.SMTP_PASS = 'mockpass';

const mockNodemailer = {
    createTransport: function(config) {
        assert.strictEqual(config.host, 'mock');
        assert.strictEqual(config.port, '465');
        assert.strictEqual(config.auth.user, 'mockuser');
        assert.strictEqual(config.auth.pass, 'mockpass');
        return {
            sendMail: function(options, cb) {
                cb(null, { response: 'mock' });
            }
        };
    }
};

const nodemailerPath = require.resolve('nodemailer');
require.cache[nodemailerPath] = {
    id: nodemailerPath,
    filename: nodemailerPath,
    loaded: true,
    exports: mockNodemailer
};

const mailController = require('../routes/mailController');
console.log('SMTP configuration successfully verified to use environment variables.');
