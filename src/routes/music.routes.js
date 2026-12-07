const express = require('express');
const multer = require('multer');
const musicController = require('../controllers/music.controller');

const router = express.Router();

const upload = multer({ storage: multer.memoryStorage() });

// form-data: title (text), music (file)
router.post('/', upload.single('music'), musicController.createMusic);

module.exports = router;
