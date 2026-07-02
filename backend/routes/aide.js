const express = require('express');
const router = express.Router();
const aideController = require('../controllers/aideController');
const auth = require('../middlewares/auth');

router.get('/', auth, aideController.getDocumentation);

module.exports = router;
