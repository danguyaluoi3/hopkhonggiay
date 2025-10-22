const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
// Thêm middleware check quyền admin ở đây!

router.post('/users', userController.createUser);

module.exports = router;