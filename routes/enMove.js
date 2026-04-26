var express = require('express');
var router = express.Router();

/* GET Move Target Page. */
// Security Fix: Added strict regex constraints to route parameters
// to prevent Local File Inclusion (LFI) and Path Traversal.
router.get('/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)', function(req, res, next) {
    res.render("en/" + req.params.dir + "/" + req.params.file, {
        emailTo: req.query.emailTo
    })
});

module.exports = router;
