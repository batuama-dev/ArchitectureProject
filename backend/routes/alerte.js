const express = require('express');
const router = express.Router();
const alerteController = require('../controllers/alerteController');
const auth = require('../middlewares/auth');

router.get('/', auth, alerteController.getAlertes);

module.exports = router;
