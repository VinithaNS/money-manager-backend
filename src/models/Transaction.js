const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['income', 'expense'],
    required: true
  },
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    required: true
  },
  division: {
    type: String,
    enum: ['office', 'personal'],
    required: true
  },
  account: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    default: Date.now,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now,
    immutable: true
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field on save
transactionSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Method to check if transaction can be edited (within 12 hours)
transactionSchema.methods.canEdit = function() {
  const twelveHoursInMs = 12 * 60 * 60 * 1000;
  const timeSinceCreation = Date.now() - this.createdAt.getTime();
  return timeSinceCreation <= twelveHoursInMs;
};

module.exports = mongoose.model('Transaction', transactionSchema);
