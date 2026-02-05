const Transfer = require('../models/Transfer');
const Account = require('../models/Account');

// Get all transfers
exports.getTransfers = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    
    let filter = {};
    
    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      if (endDate) filter.date.$lte = new Date(endDate);
    }
    
    const transfers = await Transfer.find(filter).sort({ date: -1 });
    res.json({ success: true, data: transfers });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create new transfer
exports.createTransfer = async (req, res) => {
  try {
    const { fromAccount, toAccount, amount, description, date } = req.body;
    
    if (!fromAccount || !toAccount || !amount) {
      return res.status(400).json({ 
        success: false, 
        message: 'From account, to account, and amount are required' 
      });
    }
    
    if (fromAccount === toAccount) {
      return res.status(400).json({ 
        success: false, 
        message: 'Cannot transfer to the same account' 
      });
    }
    
    // Update account balances
    const fromAccountDoc = await Account.findOne({ name: fromAccount });
    const toAccountDoc = await Account.findOne({ name: toAccount });
    
    if (!fromAccountDoc) {
      return res.status(404).json({ success: false, message: 'From account not found' });
    }
    
    if (!toAccountDoc) {
      return res.status(404).json({ success: false, message: 'To account not found' });
    }
    
    if (fromAccountDoc.balance < amount) {
      return res.status(400).json({ success: false, message: 'Insufficient balance' });
    }
    
    fromAccountDoc.balance -= amount;
    toAccountDoc.balance += amount;
    
    await fromAccountDoc.save();
    await toAccountDoc.save();
    
    const transfer = new Transfer({
      fromAccount,
      toAccount,
      amount,
      description,
      date: date || Date.now()
    });
    
    await transfer.save();
    
    res.status(201).json({ success: true, data: transfer });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get transfer by ID
exports.getTransferById = async (req, res) => {
  try {
    const transfer = await Transfer.findById(req.params.id);
    if (!transfer) {
      return res.status(404).json({ success: false, message: 'Transfer not found' });
    }
    res.json({ success: true, data: transfer });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
