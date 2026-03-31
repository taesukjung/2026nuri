var express = require('express');
var router = express.Router();

/* GET Move Target Page. */
router.get('/:dir/:file', function(req, res, next) {
    const regex = /^[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)?$/;
    if (!regex.test(req.params.dir) || !regex.test(req.params.file)) {
        return res.status(400).send("Invalid path");
    }
    res.render("en/" + req.params.dir + "/" + req.params.file, {
        emailTo: req.query.emailTo
    })
});

module.exports = router;
