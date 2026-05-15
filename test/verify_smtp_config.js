const assert = require('assert');

// Mock nodemailer
const nodemailerPath = require.resolve('nodemailer');
let createdOptions = null;
let sendMailOptions = null;

require.cache[nodemailerPath] = {
    id: nodemailerPath,
    filename: nodemailerPath,
    loaded: true,
    exports: {
        createTransport: (options) => {
            createdOptions = options;
            return {
                sendMail: (options, callback) => {
                    sendMailOptions = options;
                    callback(null, { response: '250 OK' });
                }
            };
        }
    }
};

process.env.SMTP_HOST = 'test.host';
process.env.SMTP_PORT = '123';
process.env.SMTP_USER = 'test.user';
process.env.SMTP_PASS = 'test.pass';

const mailController = require('../routes/mailController.js');

assert.strictEqual(createdOptions.host, 'test.host');
assert.strictEqual(createdOptions.port, '123');
assert.strictEqual(createdOptions.auth.user, 'test.user');
assert.strictEqual(createdOptions.auth.pass, 'test.pass');

const req = {
    body: {
        div: 'test@example.com',
        companyNm: 'Test Co',
        empNm: 'Test User',
        position: 'Tester',
        telNo: '123',
        email: 'tester@example.com',
        content: 'Testing'
    }
};

const res = {
    redirect: (path) => {
        assert.strictEqual(path, '/');
        assert.strictEqual(sendMailOptions.from, 'test.user');
        assert.strictEqual(sendMailOptions.to, 'test@example.com');
        console.log('Test passed successfully.');
    }
};

const route = mailController.stack.find(r => r.route && r.route.path === '/sendMail');
route.route.stack[0].handle(req, res, () => {});
