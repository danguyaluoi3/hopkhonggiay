const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/login', authController.login);
// router.post('/register', ...) // Admin mới có quyền tạo user

module.exports = router;