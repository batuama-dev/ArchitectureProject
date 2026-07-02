const express = require('express');
const router = express.Router();
const rapportController = require('../controllers/rapportController');
const auth = require('../middlewares/auth');
const rbac = require('../middlewares/rbac');

router.get('/', auth, rbac('inspecteur'), rapportController.getRapports);

module.exports = router;
