const express = require('express');
const router = express.Router();
const minuteController = require('../controllers/minuteController');

router.post('/minutes', minuteController.createMinute);
router.get('/minutes/:meeting_id', minuteController.getMeetingMinute);

module.exports = router;