const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');

// Dashboard routes
router.get('/', dashboardController.getDashboardSummary);
router.get('/monthly', dashboardController.getMonthlyBreakdown);
router.get('/category', dashboardController.getCategorySummary);

module.exports = router;
