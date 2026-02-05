# Money Manager Backend

A comprehensive backend API for managing personal finances, tracking income and expenses, and generating financial reports.

## Features

- **Transaction Management**: Create, read, update, and delete income and expense transactions
- **Category System**: Organize transactions with customizable categories
- **Account Management**: Track multiple accounts (cash, bank, credit card)
- **Account Transfers**: Transfer funds between different accounts
- **Dashboard Analytics**: Get insights with monthly, weekly, and yearly summaries
- **Division Tracking**: Separate office and personal expenses
- **Time-based Editing**: Edit or delete transactions within 12 hours of creation
- **Filtering & Search**: Filter transactions by date range, category, division, and account
- **Transaction History**: View complete transaction history with pagination

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB Atlas
- **ODM**: Mongoose
- **CORS**: Enabled for frontend integration

## Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd money-manager-backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

4. Update the `.env` file with your MongoDB Atlas connection string:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/money-manager?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
```

5. Start the server:
```bash
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### Transactions

- `GET /api/transactions` - Get all transactions with optional filters
  - Query params: `type`, `division`, `category`, `startDate`, `endDate`, `account`
- `GET /api/transactions/history` - Get paginated transaction history
  - Query params: `limit`, `skip`
- `GET /api/transactions/:id` - Get transaction by ID
- `POST /api/transactions` - Create new transaction
- `PUT /api/transactions/:id` - Update transaction (within 12 hours)
- `DELETE /api/transactions/:id` - Delete transaction (within 12 hours)

### Categories

- `GET /api/categories` - Get all categories
  - Query params: `type` (income/expense)
- `GET /api/categories/:id` - Get category by ID
- `POST /api/categories` - Create new category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

### Accounts

- `GET /api/accounts` - Get all accounts
- `GET /api/accounts/:id` - Get account by ID
- `POST /api/accounts` - Create new account
- `PUT /api/accounts/:id` - Update account
- `DELETE /api/accounts/:id` - Delete account

### Transfers

- `GET /api/transfers` - Get all transfers
  - Query params: `startDate`, `endDate`
- `GET /api/transfers/:id` - Get transfer by ID
- `POST /api/transfers` - Create new transfer

### Dashboard

- `GET /api/dashboard/summary` - Get dashboard summary
  - Query params: `period` (week/month/year), `startDate`, `endDate`
- `GET /api/dashboard/monthly` - Get monthly breakdown
  - Query params: `year`
- `GET /api/dashboard/category-summary` - Get category-wise summary
  - Query params: `startDate`, `endDate`

## Data Models

### Transaction
```javascript
{
  type: String, // 'income' or 'expense'
  amount: Number,
  description: String,
  category: String,
  division: String, // 'office' or 'personal'
  account: String,
  date: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Category
```javascript
{
  name: String,
  type: String, // 'income', 'expense', or 'both'
  icon: String,
  color: String,
  createdAt: Date
}
```

### Account
```javascript
{
  name: String,
  type: String, // 'cash', 'bank', 'credit_card', 'other'
  balance: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Transfer
```javascript
{
  fromAccount: String,
  toAccount: String,
  amount: Number,
  description: String,
  date: Date,
  createdAt: Date
}
```

## Request Examples

### Create Transaction
```bash
POST /api/transactions
Content-Type: application/json

{
  "type": "expense",
  "amount": 500,
  "description": "Lunch with team",
  "category": "food",
  "division": "office",
  "account": "Cash"
}
```

### Get Dashboard Summary
```bash
GET /api/dashboard/summary?period=month
```

### Create Transfer
```bash
POST /api/transfers
Content-Type: application/json

{
  "fromAccount": "Cash",
  "toAccount": "Bank",
  "amount": 1000,
  "description": "Deposit to bank"
}
```

## Environment Variables

- `MONGODB_URI`: MongoDB Atlas connection string
- `PORT`: Server port (default: 5000)
- `NODE_ENV`: Environment (development/production)

## Validation

All endpoints include proper validation:
- Transaction amounts must be positive
- Transactions can only be edited/deleted within 12 hours
- Transfers require sufficient balance
- Required fields are enforced

## Error Handling

The API returns consistent error responses:
```javascript
{
  "success": false,
  "message": "Error description"
}
```

## Deployment

The application is ready for deployment to platforms like:
- Heroku
- Railway
- Render
- AWS
- Google Cloud Platform

Make sure to set environment variables in your deployment platform.

## License

This project is open-source and available for educational purposes.
