const express = require('express');
const router = express.Router();
const contribuableController = require('../controllers/contribuableController');
const auth = require('../middlewares/auth');
const rbac = require('../middlewares/rbac');

router.get('/', auth, rbac('inspecteur'), contribuableController.getContribuables);
router.post('/', auth, rbac('inspecteur'), contribuableController.creerContribuable);

module.exports = router;
