const express = require('express');
const router = express.Router();
const bilanController = require('../controllers/bilanController');
const auth = require('../middlewares/auth');

router.get('/', auth, bilanController.getBilans);
router.post('/', auth, bilanController.deposerBilan);

module.exports = router;
