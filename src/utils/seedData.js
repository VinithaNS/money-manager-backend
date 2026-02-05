const mongoose = require('mongoose');
const Category = require('../models/Category');
const Account = require('../models/Account');

// Sample categories
const defaultCategories = [
  { name: 'Salary', type: 'income', icon: '💰', color: '#10B981' },
  { name: 'Freelance', type: 'income', icon: '💼', color: '#3B82F6' },
  { name: 'Investment', type: 'income', icon: '📈', color: '#8B5CF6' },
  { name: 'Other Income', type: 'income', icon: '💵', color: '#14B8A6' },
  
  { name: 'Food', type: 'expense', icon: '🍔', color: '#EF4444' },
  { name: 'Fuel', type: 'expense', icon: '⛽', color: '#F59E0B' },
  { name: 'Movie', type: 'expense', icon: '🎬', color: '#EC4899' },
  { name: 'Medical', type: 'expense', icon: '🏥', color: '#06B6D4' },
  { name: 'Loan', type: 'expense', icon: '🏦', color: '#6366F1' },
  { name: 'Shopping', type: 'expense', icon: '🛒', color: '#F97316' },
  { name: 'Bills', type: 'expense', icon: '📄', color: '#84CC16' },
  { name: 'Entertainment', type: 'expense', icon: '🎮', color: '#A855F7' },
  { name: 'Transport', type: 'expense', icon: '🚗', color: '#0EA5E9' },
  { name: 'Education', type: 'expense', icon: '📚', color: '#22C55E' },
  { name: 'Other Expense', type: 'expense', icon: '💸', color: '#64748B' }
];

// Sample accounts
const defaultAccounts = [
  { name: 'Cash', type: 'cash', balance: 0 },
  { name: 'Bank', type: 'bank', balance: 0 },
  { name: 'Credit Card', type: 'credit_card', balance: 0 }
];

// Seed function
const seedDatabase = async () => {
  try {
    // Check if categories already exist
    const existingCategories = await Category.countDocuments();
    if (existingCategories === 0) {
      await Category.insertMany(defaultCategories);
      console.log('✅ Default categories seeded');
    } else {
      console.log('ℹ️  Categories already exist, skipping...');
    }
    
    // Check if accounts already exist
    const existingAccounts = await Account.countDocuments();
    if (existingAccounts === 0) {
      await Account.insertMany(defaultAccounts);
      console.log('✅ Default accounts seeded');
    } else {
      console.log('ℹ️  Accounts already exist, skipping...');
    }
    
    console.log('✅ Database seeding completed');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  }
};

module.exports = seedDatabase;
