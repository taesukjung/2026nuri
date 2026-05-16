const assert = require('assert');
const path = require('path');

// Mock nodemailer
const nodemailerPath = require.resolve('nodemailer');
require.cache[nodemailerPath] = {
    id: nodemailerPath,
    filename: nodemailerPath,
    loaded: true,
    exports: {
        createTransport: (options) => {
            assert.strictEqual(options.host, process.env.SMTP_HOST);
            assert.strictEqual(options.port, process.env.SMTP_PORT);
            assert.strictEqual(options.auth.user, process.env.SMTP_USER);
            assert.strictEqual(options.auth.pass, process.env.SMTP_PASS);
            console.log('SMTP config verified successfully');
            return {
                sendMail: () => {}
            };
        }
    }
};

// Require the controller which will trigger createTransport
require('../routes/mailController');
