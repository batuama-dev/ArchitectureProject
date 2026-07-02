const express = require('express');
const router = express.Router();
const paiementController = require('../controllers/paiementController');
const auth = require('../middlewares/auth');

router.get('/', auth, paiementController.getPaiements);
router.post('/', auth, paiementController.creerPaiement);

module.exports = router;
