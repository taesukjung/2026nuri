const assert = require('assert');
const express = require('express');

// Mock Models
const mockModels = {
    tbl_ref: {
        countCalls: 0,
        findAllCalls: 0,
        findAndCountAllCalls: 0,
        create: function () { return Promise.resolve({}); },
        count: function (opts, cb) {
            this.countCalls++;
            if (cb) cb(0);
            return Promise.resolve(0);
        },
        findAll: function () {
            this.findAllCalls++;
            return Promise.resolve([ { b_id: 1, b_text: 'mock_ref' } ]);
        },
        findAndCountAll: function () {
            this.findAndCountAllCalls++;
            return Promise.resolve({ count: 1, rows: [ { b_id: 1, b_text: 'mock_ref' } ] });
        }
    },
    tbl_bbs: {
        countCalls: 0,
        findAllCalls: 0,
        findAndCountAllCalls: 0,
        create: function () { return Promise.resolve({}); },
        count: function (opts, cb) {
            this.countCalls++;
            if (cb) cb(0);
            return Promise.resolve(0);
        },
        findAll: function () {
            this.findAllCalls++;
            return Promise.resolve([ { b_id: 1, b_text: 'mock_bbs' } ]);
        },
        findAndCountAll: function () {
            this.findAndCountAllCalls++;
            return Promise.resolve({ count: 1, rows: [ { b_id: 1, b_text: 'mock_bbs' } ] });
        }
    }
};

// Patch require.cache
require.cache[require.resolve('../models')] = {
    exports: mockModels
};

// Import controllers
const refController = require('../routes/refController');
const bbsController = require('../routes/bbsController');

async function testRefInsert() {
    mockModels.tbl_ref.countCalls = 0;
    mockModels.tbl_ref.findAllCalls = 0;

    const app = express();
    app.set('views', __dirname + '/../views');
    app.set('view engine', 'html');
    app.engine('html', require('ejs').renderFile);

    const router = refController(app);
    let redirectCalled = false;

    const req = { body: {} };
    const res = {
        redirect: function (path) {
            redirectCalled = true;
        }
    };

    // Find the insert route handler
    const route = router.stack.find(layer => layer.route && layer.route.path === '/insert' && layer.route.methods.post);

    if (route) {
        await new Promise((resolve) => {
            const originalRedirect = res.redirect;
            res.redirect = function(path) {
                originalRedirect(path);
                resolve();
            }
            route.route.stack[0].handle(req, res, () => {});
        });
    }

    assert.strictEqual(mockModels.tbl_ref.countCalls, 0, 'tbl_ref.count() should not be called');
    assert.strictEqual(mockModels.tbl_ref.findAllCalls, 0, 'tbl_ref.findAll() should not be called in insert');
    console.log('testRefInsert passed');
}

async function testBbsInsert() {
    mockModels.tbl_bbs.countCalls = 0;

    const app = express();
    app.use((req, res, next) => { res.render = () => res.send('mock'); next(); });

    const router = bbsController(app);

    const req = { body: {} };
    const res = {
        render: function () {}
    };

    const route = router.stack.find(layer => layer.route && layer.route.path === '/insert' && layer.route.methods.post);

    if (route) {
         await new Promise((resolve) => {
            const originalRender = res.render;
            res.render = function(path) {
                originalRender(path);
                resolve();
            }
            route.route.stack[0].handle(req, res, () => {});
        });
    }

    assert.strictEqual(mockModels.tbl_bbs.countCalls, 0, 'tbl_bbs.count() should not be called');
    console.log('testBbsInsert passed');
}

async function testRefGetContent() {
    mockModels.tbl_ref.findAndCountAllCalls = 0;
    mockModels.tbl_ref.findAllCalls = 0;

    const app = express();
    const router = refController(app);

    const req = { query: { b_id: 1 } };
    let responseData = null;
    const res = {
        send: function (data) {
            responseData = data;
        }
    };

    const route = router.stack.find(layer => layer.route && layer.route.path === '/getContent' && layer.route.methods.get);

    if (route) {
        await new Promise((resolve) => {
            const originalSend = res.send;
            res.send = function(data) {
                originalSend(data);
                responseData = data;
                resolve();
            }
            route.route.stack[0].handle(req, res, () => {});
        });
    }

    assert.strictEqual(mockModels.tbl_ref.findAndCountAllCalls, 0, 'tbl_ref.findAndCountAll() should not be called');
    assert.strictEqual(mockModels.tbl_ref.findAllCalls, 1, 'tbl_ref.findAll() should be called');
    assert.deepStrictEqual(responseData.REF_LIST, [ { b_id: 1, b_text: 'mock_ref' } ], 'REF_LIST should be the direct array result');
    console.log('testRefGetContent passed');
}


async function testBbsGetContent() {
    mockModels.tbl_bbs.findAndCountAllCalls = 0;
    mockModels.tbl_bbs.findAllCalls = 0;

    const app = express();
    const router = bbsController(app);

    const req = { query: { b_id: 1 } };
    let responseData = null;
    const res = {
        send: function (data) {
            responseData = data;
        }
    };

    const route = router.stack.find(layer => layer.route && layer.route.path === '/getContent' && layer.route.methods.get);

    if (route) {
        await new Promise((resolve) => {
            const originalSend = res.send;
            res.send = function(data) {
                originalSend(data);
                responseData = data;
                resolve();
            }
            route.route.stack[0].handle(req, res, () => {});
        });
    }

    assert.strictEqual(mockModels.tbl_bbs.findAndCountAllCalls, 0, 'tbl_bbs.findAndCountAll() should not be called');
    assert.strictEqual(mockModels.tbl_bbs.findAllCalls, 1, 'tbl_bbs.findAll() should be called');
    assert.deepStrictEqual(responseData.BBS_LIST, [ { b_id: 1, b_text: 'mock_bbs' } ], 'BBS_LIST should be the direct array result');
    console.log('testBbsGetContent passed');
}


async function runAll() {
    try {
        await testRefInsert();
        await testBbsInsert();
        await testRefGetContent();
        await testBbsGetContent();
        console.log('All redundant query tests passed!');
    } catch (err) {
        console.error('Test failed:', err);
        process.exit(1);
    }
}

runAll();
