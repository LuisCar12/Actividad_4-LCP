const express = require('express');
const router = express.Router();
const userCtrl = require('../controllers/users.controller');


router.post("/register", userCtrl.register);
router.get("/", userCtrl.getAll);

module.exports = router;