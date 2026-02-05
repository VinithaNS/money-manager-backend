const Transaction = require('../models/Transaction');

// Get dashboard summary for a period
exports.getDashboardSummary = async (req, res) => {
  try {
    const { period = 'month', startDate, endDate } = req.query;
    
    let dateFilter = {};
    const now = new Date();
    
    if (startDate && endDate) {
      dateFilter = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    } else {
      switch (period) {
        case 'week':
          const weekStart = new Date(now);
          weekStart.setDate(now.getDate() - now.getDay());
          weekStart.setHours(0, 0, 0, 0);
          dateFilter = { $gte: weekStart };
          break;
        
        case 'month':
          const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
          dateFilter = { $gte: monthStart };
          break;
        
        case 'year':
          const yearStart = new Date(now.getFullYear(), 0, 1);
          dateFilter = { $gte: yearStart };
          break;
        
        default:
          const defaultMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
          dateFilter = { $gte: defaultMonthStart };
      }
    }
    
    // Get income and expense totals
    const incomeTotal = await Transaction.aggregate([
      { $match: { type: 'income', date: dateFilter } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);
    
    const expenseTotal = await Transaction.aggregate([
      { $match: { type: 'expense', date: dateFilter } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);
    
    // Get category-wise breakdown
    const categoryBreakdown = await Transaction.aggregate([
      { $match: { date: dateFilter } },
      { 
        $group: { 
          _id: { category: '$category', type: '$type' },
          total: { $sum: '$amount' },
          count: { $sum: 1 }
        } 
      },
      { $sort: { total: -1 } }
    ]);
    
    // Get division-wise breakdown
    const divisionBreakdown = await Transaction.aggregate([
      { $match: { date: dateFilter } },
      { 
        $group: { 
          _id: { division: '$division', type: '$type' },
          total: { $sum: '$amount' },
          count: { $sum: 1 }
        } 
      }
    ]);
    
    res.json({
      success: true,
      data: {
        period,
        income: incomeTotal[0]?.total || 0,
        expense: expenseTotal[0]?.total || 0,
        balance: (incomeTotal[0]?.total || 0) - (expenseTotal[0]?.total || 0),
        categoryBreakdown,
        divisionBreakdown
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get monthly breakdown for the year
exports.getMonthlyBreakdown = async (req, res) => {
  try {
    const { year = new Date().getFullYear() } = req.query;
    
    const yearStart = new Date(year, 0, 1);
    const yearEnd = new Date(year, 11, 31, 23, 59, 59);
    
    const monthlyData = await Transaction.aggregate([
      { 
        $match: { 
          date: { $gte: yearStart, $lte: yearEnd }
        } 
      },
      {
        $group: {
          _id: { 
            month: { $month: '$date' },
            type: '$type'
          },
          total: { $sum: '$amount' }
        }
      },
      { $sort: { '_id.month': 1 } }
    ]);
    
    // Format data for frontend
    const formattedData = [];
    for (let month = 1; month <= 12; month++) {
      const incomeData = monthlyData.find(d => d._id.month === month && d._id.type === 'income');
      const expenseData = monthlyData.find(d => d._id.month === month && d._id.type === 'expense');
      
      formattedData.push({
        month,
        income: incomeData?.total || 0,
        expense: expenseData?.total || 0,
        balance: (incomeData?.total || 0) - (expenseData?.total || 0)
      });
    }
    
    res.json({ success: true, data: formattedData });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get category summary
exports.getCategorySummary = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    
    let dateFilter = {};
    if (startDate && endDate) {
      dateFilter = {
        date: {
          $gte: new Date(startDate),
          $lte: new Date(endDate)
        }
      };
    }
    
    const categorySummary = await Transaction.aggregate([
      { $match: dateFilter },
      {
        $group: {
          _id: '$category',
          totalIncome: {
            $sum: {
              $cond: [{ $eq: ['$type', 'income'] }, '$amount', 0]
            }
          },
          totalExpense: {
            $sum: {
              $cond: [{ $eq: ['$type', 'expense'] }, '$amount', 0]
            }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { totalExpense: -1 } }
    ]);
    
    res.json({ success: true, data: categorySummary });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
