var express = require('express');
var router = express.Router();

/* GET Move Target Page. */
// Security: Use regex to prevent path traversal (LFI)
router.get('/:dir([a-zA-Z0-9_-]+)/:file([a-zA-Z0-9_.-]+)', function(req, res, next) {
    res.render("en/" + req.params.dir + "/" + req.params.file, {
        emailTo: req.query.emailTo
    })
});

module.exports = router;
