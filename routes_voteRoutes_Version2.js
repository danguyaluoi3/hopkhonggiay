const express = require('express');
const router = express.Router();
const voteController = require('../controllers/voteController');

router.post('/votes', voteController.createVote);
router.get('/votes/:meeting_id', voteController.getMeetingVotes);

module.exports = router;