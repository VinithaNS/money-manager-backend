const Transaction = require('../models/Transaction');
const Account = require('../models/Account');

// Get all transactions with optional filters
exports.getTransactions = async (req, res) => {
  try {
    const { type, division, category, startDate, endDate, account } = req.query;
    
    let filter = {};
    
    if (type) filter.type = type;
    if (division) filter.division = division;
    if (category) filter.category = category;
    if (account) filter.account = account;
    
    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      if (endDate) filter.date.$lte = new Date(endDate);
    }
    
    const transactions = await Transaction.find(filter).sort({ date: -1 });
    res.json({ success: true, data: transactions });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get transaction by ID
exports.getTransactionById = async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);
    if (!transaction) {
      return res.status(404).json({ success: false, message: 'Transaction not found' });
    }
    res.json({ success: true, data: transaction });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create new transaction
exports.createTransaction = async (req, res) => {
  try {
    const { type, amount, description, category, division, account, date } = req.body;
    
    // Validation
    if (!type || !amount || !description || !category || !division || !account) {
      return res.status(400).json({ 
        success: false, 
        message: 'All fields are required' 
      });
    }
    
    const transaction = new Transaction({
      type,
      amount,
      description,
      category,
      division,
      account,
      date: date || Date.now()
    });
    
    await transaction.save();
    
    // Update account balance
    const accountDoc = await Account.findOne({ name: account });
    if (accountDoc) {
      if (type === 'income') {
        accountDoc.balance += amount;
      } else {
        accountDoc.balance -= amount;
      }
      await accountDoc.save();
    }
    
    res.status(201).json({ success: true, data: transaction });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update transaction
exports.updateTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);
    
    if (!transaction) {
      return res.status(404).json({ success: false, message: 'Transaction not found' });
    }
    
    // Check if transaction can be edited (within 12 hours)
    if (!transaction.canEdit()) {
      return res.status(403).json({ 
        success: false, 
        message: 'Transaction cannot be edited after 12 hours' 
      });
    }
    
    const { type, amount, description, category, division, account, date } = req.body;
    
    // Revert old transaction from account balance
    const oldAccount = await Account.findOne({ name: transaction.account });
    if (oldAccount) {
      if (transaction.type === 'income') {
        oldAccount.balance -= transaction.amount;
      } else {
        oldAccount.balance += transaction.amount;
      }
      await oldAccount.save();
    }
    
    // Update transaction
    if (type) transaction.type = type;
    if (amount) transaction.amount = amount;
    if (description) transaction.description = description;
    if (category) transaction.category = category;
    if (division) transaction.division = division;
    if (account) transaction.account = account;
    if (date) transaction.date = date;
    
    await transaction.save();
    
    // Apply new transaction to account balance
    const newAccount = await Account.findOne({ name: transaction.account });
    if (newAccount) {
      if (transaction.type === 'income') {
        newAccount.balance += transaction.amount;
      } else {
        newAccount.balance -= transaction.amount;
      }
      await newAccount.save();
    }
    
    res.json({ success: true, data: transaction });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete transaction
exports.deleteTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);
    
    if (!transaction) {
      return res.status(404).json({ success: false, message: 'Transaction not found' });
    }
    
    // Check if transaction can be edited (within 12 hours)
    if (!transaction.canEdit()) {
      return res.status(403).json({ 
        success: false, 
        message: 'Transaction cannot be deleted after 12 hours' 
      });
    }
    
    // Revert transaction from account balance
    const accountDoc = await Account.findOne({ name: transaction.account });
    if (accountDoc) {
      if (transaction.type === 'income') {
        accountDoc.balance -= transaction.amount;
      } else {
        accountDoc.balance += transaction.amount;
      }
      await accountDoc.save();
    }
    
    await Transaction.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Transaction deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get transaction history
exports.getHistory = async (req, res) => {
  try {
    const { limit = 50, skip = 0 } = req.query;
    
    const transactions = await Transaction.find()
      .sort({ date: -1 })
      .limit(parseInt(limit))
      .skip(parseInt(skip));
    
    const total = await Transaction.countDocuments();
    
    res.json({ 
      success: true, 
      data: transactions,
      total,
      limit: parseInt(limit),
      skip: parseInt(skip)
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
