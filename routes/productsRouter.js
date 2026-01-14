const express = require('express');
const router = express.Router();

router.get('/', function(req, res){
    res.send('hey from product router')
})

module.exports = router;