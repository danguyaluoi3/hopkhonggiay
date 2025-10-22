const express = require('express');
const router = express.Router();
const searchController = require('../controllers/searchController');

router.get('/search/meetings', searchController.searchMeetings);
router.get('/search/documents', searchController.searchDocuments);
router.get('/search/minutes', searchController.searchMinutes);

module.exports = router;