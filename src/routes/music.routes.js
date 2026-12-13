const express = require('express');
const path = require('path');
const multer = require('multer');
const musicController = require('../controllers/music.controller');

const router = express.Router();

const upload = multer({ storage: multer.diskStorage({ destination: (req, file, cb) => cb(null, path.join(__dirname, '..', 'uploads')), filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname) }), limits: { fileSize: 10 * 1024 * 1024 } });

// form-data: title (text), music (file)
router.post('/', upload.single('music'), musicController.createMusic);

module.exports = router;
