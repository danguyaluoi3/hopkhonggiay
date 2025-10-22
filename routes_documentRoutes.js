const express = require('express');
const router = express.Router();
const documentController = require('../controllers/documentController');
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });

router.post('/documents/upload', upload.single('file'), documentController.uploadDocument);

module.exports = router;