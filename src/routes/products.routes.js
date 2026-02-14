const express = require('express');
const router = express.Router();
const productCtrl = require('../controllers/products.controller.js');
const { verifyToken, isAdmin } = require('../middlewares/auth.js');

router.get('/', verifyToken, productCtrl.getAll);
router.get('/:id', verifyToken, productCtrl.getById);

router.put('/:id', verifyToken, productCtrl.update);

router.post('/', verifyToken, isAdmin, productCtrl.create);
router.delete('/:id', verifyToken, isAdmin, productCtrl.delete);

module.exports = router;