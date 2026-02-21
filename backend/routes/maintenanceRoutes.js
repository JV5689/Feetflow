const express = require('express');
const router = express.Router();
const { getMaintenanceLogs, addMaintenanceLog } = require('../controllers/maintenanceController');

router.get('/', getMaintenanceLogs);
router.post('/', addMaintenanceLog);

module.exports = router;
