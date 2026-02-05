const express = require('express');
const router = express.Router();
const transferController = require('../controllers/transferController');
const { validateTransfer } = require('../middleware/validator');

// Transfer routes
router.get('/', transferController.getTransfers);
router.get('/:id', transferController.getTransferById);
router.post('/', validateTransfer, transferController.createTransfer);

module.exports = router;
