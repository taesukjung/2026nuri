var express = require('express');
var router = express.Router();

/* GET Move Target Page. */
router.get('/:dir/:file', function(req, res, next) {
    const dir = req.params.dir;
    const file = req.params.file;

    // Validate path to prevent Directory Traversal / LFI
    // Allow alphanumeric characters, underscores, hyphens, and one optional dot for file extension
    const safeDirRegex = /^[a-zA-Z0-9_-]+$/;
    const safeFileRegex = /^[a-zA-Z0-9_-]+(\.[a-zA-Z0-9]+)?$/;

    if (!safeDirRegex.test(dir) || !safeFileRegex.test(file)) {
        return res.status(400).send('Bad Request');
    }

    res.render("en/" + dir + "/" + file, {
        emailTo: req.query.emailTo
    })
});

module.exports = router;
