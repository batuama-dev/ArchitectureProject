const express = require('express');
const router = express.Router();
const agentController = require('../controllers/agentController');
const auth = require('../middlewares/auth');
const rbac = require('../middlewares/rbac');

router.get('/', auth, rbac('admin'), agentController.getAgents);
router.post('/', auth, rbac('admin'), agentController.creerAgent);

module.exports = router;
