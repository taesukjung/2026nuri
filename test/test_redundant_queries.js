const assert = require('assert');
const express = require('express');
const bodyParser = require('body-parser');

// Mock Models
const mock_tbl_bbs = {
    create: async () => ({ id: 1 }),
    count: async () => 0,
    findAll: async () => [{ id: 1, text: 'bbs' }],
    findAndCountAll: async () => ({ count: 1, rows: [{ id: 1, text: 'bbs' }] }),
    findOne: async () => ({ b_count: 0, b_text: 'test' }),
    update: async () => [1]
};

const mock_tbl_ref = {
    create: async () => ({ id: 1 }),
    count: async () => 0,
    findAll: async () => [{ id: 1, text: 'ref' }],
    findAndCountAll: async () => ({ count: 1, rows: [{ id: 1, text: 'ref' }] }),
    findOne: async () => ({ b_count: 0, b_text: 'test' }),
    update: async () => [1]
};

// Spies
let spies = {
    bbs_count: 0,
    bbs_findAll: 0,
    bbs_findAndCountAll: 0,
    ref_count: 0,
    ref_findAll: 0,
    ref_findAndCountAll: 0,
};

// Override methods with spies
mock_tbl_bbs.count = async (...args) => { spies.bbs_count++; return 0; };
mock_tbl_bbs.findAll = async (...args) => { spies.bbs_findAll++; return [{ id: 1, text: 'bbs' }]; };
mock_tbl_bbs.findAndCountAll = async (...args) => { spies.bbs_findAndCountAll++; return { count: 1, rows: [{ id: 1, text: 'bbs' }] }; };

mock_tbl_ref.count = async (...args) => { spies.ref_count++; return 0; };
mock_tbl_ref.findAll = async (...args) => { spies.ref_findAll++; return [{ id: 1, text: 'ref' }]; };
mock_tbl_ref.findAndCountAll = async (...args) => { spies.ref_findAndCountAll++; return { count: 1, rows: [{ id: 1, text: 'ref' }] }; };

// Patch require.cache
require.cache[require.resolve('../models')] = {
    exports: {
        tbl_bbs: mock_tbl_bbs,
        tbl_ref: mock_tbl_ref
    }
};

// Load Controllers after patching
const bbsController = require('../routes/bbsController');
const refController = require('../routes/refController');

// Helper to create mock request/response
const mockReq = (body = {}, query = {}) => ({ body, query });
const mockRes = (resolve) => ({
    send: (data) => resolve({ type: 'send', data }),
    render: (view, data) => resolve({ type: 'render', view, data }),
    redirect: (url) => resolve({ type: 'redirect', url })
});

// Setup mock Express app context
const mockApp = { use: () => {} };
const bbsRouter = bbsController(mockApp);
const refRouter = refController(mockApp);

// Test Runner
async function runTests() {
    let passed = 0;
    let failed = 0;

    function assertEq(actual, expected, msg) {
        try {
            assert.deepStrictEqual(actual, expected);
            passed++;
        } catch (e) {
            console.error(`❌ FAIL: ${msg}`);
            console.error(`   Expected:`, expected);
            console.error(`   Actual:  `, actual);
            failed++;
        }
    }

    // Helper to find route handler
    const findHandler = (router, method, path) => {
        const layer = router.stack.find(l => l.route && l.route.path === path && l.route.methods[method.toLowerCase()]);
        if (!layer) throw new Error(`Route ${method} ${path} not found`);
        return layer.route.stack[0].handle;
    };

    console.log("Running Performance Optimization Tests...\n");

    // 1. Test BBS /insert
    console.log("Testing BBS /insert...");
    spies.bbs_count = 0;
    const bbsInsertHandler = findHandler(bbsRouter, 'post', '/insert');
    let bbsInsertResult = await new Promise(resolve => bbsInsertHandler(mockReq(), mockRes(resolve), () => {}));
    assertEq(spies.bbs_count, 0, "bbs /insert should not call tbl_bbs.count()");
    assertEq(bbsInsertResult.type, 'render', "bbs /insert should render a view");
    assertEq(bbsInsertResult.view, 'contact/contact1.html', "bbs /insert should render correct view");

    // 2. Test BBS /getContent
    console.log("Testing BBS /getContent...");
    spies.bbs_findAll = 0;
    spies.bbs_findAndCountAll = 0;
    const bbsGetContentHandler = findHandler(bbsRouter, 'get', '/getContent');
    let bbsGetContentResult = await new Promise(resolve => bbsGetContentHandler(mockReq({},{b_id:1}), mockRes(resolve), () => {}));
    assertEq(spies.bbs_findAndCountAll, 0, "bbs /getContent should not call tbl_bbs.findAndCountAll()");
    assertEq(spies.bbs_findAll, 1, "bbs /getContent should call tbl_bbs.findAll()");
    assertEq(bbsGetContentResult.data, { BBS_LIST: [{ id: 1, text: 'bbs' }] }, "bbs /getContent should send correct data structure");

    // 3. Test REF /insert
    console.log("Testing REF /insert...");
    spies.ref_count = 0;
    spies.ref_findAll = 0;
    const refInsertHandler = findHandler(refRouter, 'post', '/insert');
    let refInsertResult = await new Promise(resolve => refInsertHandler(mockReq(), mockRes(resolve), () => {}));
    assertEq(spies.ref_count, 0, "ref /insert should not call tbl_ref.count()");
    assertEq(spies.ref_findAll, 0, "ref /insert should not call tbl_ref.findAll()");
    assertEq(refInsertResult.type, 'redirect', "ref /insert should redirect");
    assertEq(refInsertResult.url, '/move/archive/casestudy.html', "ref /insert should redirect to correct url");

    // 4. Test REF /getContent
    console.log("Testing REF /getContent...");
    spies.ref_findAll = 0;
    spies.ref_findAndCountAll = 0;
    const refGetContentHandler = findHandler(refRouter, 'get', '/getContent');
    let refGetContentResult = await new Promise(resolve => refGetContentHandler(mockReq({},{b_id:1}), mockRes(resolve), () => {}));
    assertEq(spies.ref_findAndCountAll, 0, "ref /getContent should not call tbl_ref.findAndCountAll()");
    assertEq(spies.ref_findAll, 1, "ref /getContent should call tbl_ref.findAll()");
    assertEq(refGetContentResult.data, { REF_LIST: [{ id: 1, text: 'ref' }] }, "ref /getContent should send correct data structure");

    console.log(`\nTests completed: ${passed} passed, ${failed} failed.`);
    if (failed > 0) process.exit(1);
}

runTests().catch(console.error);
