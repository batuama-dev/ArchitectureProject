const express = require('express');
const router = express.Router();
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });
const declarationController = require('../controllers/declarationController');
const auth = require('../middlewares/auth');

router.post('/', auth, declarationController.creerDeclaration);
router.get('/', auth, declarationController.getDeclarations);
router.post('/upload', auth, upload.single('document'), declarationController.uploaderDocument);

router.get('/stats', auth, declarationController.getStats);

module.exports = router;
