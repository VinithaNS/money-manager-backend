// Request validation middleware
const validateTransaction = (req, res, next) => {
  const { type, amount, description, category, division, account } = req.body;
  
  if (!type || !['income', 'expense'].includes(type)) {
    return res.status(400).json({ 
      success: false, 
      message: 'Valid type (income or expense) is required' 
    });
  }
  
  if (!amount || amount <= 0) {
    return res.status(400).json({ 
      success: false, 
      message: 'Amount must be greater than 0' 
    });
  }
  
  if (!description || description.trim() === '') {
    return res.status(400).json({ 
      success: false, 
      message: 'Description is required' 
    });
  }
  
  if (!category || category.trim() === '') {
    return res.status(400).json({ 
      success: false, 
      message: 'Category is required' 
    });
  }
  
  if (!division || !['office', 'personal'].includes(division)) {
    return res.status(400).json({ 
      success: false, 
      message: 'Valid division (office or personal) is required' 
    });
  }
  
  if (!account || account.trim() === '') {
    return res.status(400).json({ 
      success: false, 
      message: 'Account is required' 
    });
  }
  
  next();
};

const validateCategory = (req, res, next) => {
  const { name } = req.body;
  
  if (!name || name.trim() === '') {
    return res.status(400).json({ 
      success: false, 
      message: 'Category name is required' 
    });
  }
  
  next();
};

const validateAccount = (req, res, next) => {
  const { name } = req.body;
  
  if (!name || name.trim() === '') {
    return res.status(400).json({ 
      success: false, 
      message: 'Account name is required' 
    });
  }
  
  next();
};

const validateTransfer = (req, res, next) => {
  const { fromAccount, toAccount, amount } = req.body;
  
  if (!fromAccount || fromAccount.trim() === '') {
    return res.status(400).json({ 
      success: false, 
      message: 'From account is required' 
    });
  }
  
  if (!toAccount || toAccount.trim() === '') {
    return res.status(400).json({ 
      success: false, 
      message: 'To account is required' 
    });
  }
  
  if (!amount || amount <= 0) {
    return res.status(400).json({ 
      success: false, 
      message: 'Amount must be greater than 0' 
    });
  }
  
  if (fromAccount === toAccount) {
    return res.status(400).json({ 
      success: false, 
      message: 'Cannot transfer to the same account' 
    });
  }
  
  next();
};

module.exports = {
  validateTransaction,
  validateCategory,
  validateAccount,
  validateTransfer
};
