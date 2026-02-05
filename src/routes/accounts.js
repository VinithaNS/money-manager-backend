const express = require('express');
const router = express.Router();
const accountController = require('../controllers/accountController');
const { validateAccount } = require('../middleware/validator');

// Account routes
router.get('/', accountController.getAccounts);
router.get('/:id', accountController.getAccountById);
router.post('/', validateAccount, accountController.createAccount);
router.put('/:id', accountController.updateAccount);
router.delete('/:id', accountController.deleteAccount);

module.exports = router;
