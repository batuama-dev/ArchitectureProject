const express = require('express');
const router = express.Router();
const inspectionController = require('../controllers/inspectionController');
const auth = require('../middlewares/auth');
const rbac = require('../middlewares/rbac');

router.get('/', auth, rbac('inspecteur'), inspectionController.getInspections);
router.post('/', auth, rbac('inspecteur'), inspectionController.creerInspection);

module.exports = router;
