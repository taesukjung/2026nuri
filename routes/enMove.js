var express = require('express');
var router = express.Router();

/* GET Move Target Page. */
router.get('/:dir/:file', function(req, res, next) {
    const dir = req.params.dir;
    const file = req.params.file;

    // Validate dir and file to prevent path traversal
    const dirRegex = /^[a-zA-Z0-9_-]+$/;
    const fileRegex = /^[a-zA-Z0-9_.-]+$/;

    if (!dirRegex.test(dir) || !fileRegex.test(file)) {
        return res.status(400).send('Invalid path parameters');
    }

    res.render("en/" + dir + "/" + file, {
        emailTo: req.query.emailTo
    });
});

module.exports = router;
