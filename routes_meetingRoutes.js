const express = require('express');
const router = express.Router();
const meetingController = require('../controllers/meetingController');
// Thêm middleware kiểm tra quyền (Admin, Bí thư, Phó Bí thư...)

router.post('/meetings', meetingController.createMeeting);

module.exports = router;