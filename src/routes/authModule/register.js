const express = require("express");
const { test } = require("../../controllers/registration");
const router = express.Router();


router.get('/check',test)
console.log('route check...');

module.exports = router;



