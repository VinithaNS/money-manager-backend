# Money Manager API Documentation

## Base URL
```
http://localhost:5000/api
```

## Response Format

All responses follow this structure:

**Success Response:**
```json
{
  "success": true,
  "data": { ... }
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error description"
}
```

---

## Transactions API

### 1. Get All Transactions
**GET** `/transactions`

**Query Parameters:**
- `type` (optional): Filter by transaction type (`income` or `expense`)
- `division` (optional): Filter by division (`office` or `personal`)
- `category` (optional): Filter by category name
- `account` (optional): Filter by account name
- `startDate` (optional): Filter from date (ISO format)
- `endDate` (optional): Filter to date (ISO format)

**Example Request:**
```bash
GET /api/transactions?type=expense&division=office&startDate=2024-01-01&endDate=2024-01-31
```

**Example Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
      "type": "expense",
      "amount": 500,
      "description": "Lunch with team",
      "category": "food",
      "division": "office",
      "account": "Cash",
      "date": "2024-01-15T12:30:00.000Z",
      "createdAt": "2024-01-15T12:30:00.000Z",
      "updatedAt": "2024-01-15T12:30:00.000Z"
    }
  ]
}
```

### 2. Get Transaction History
**GET** `/transactions/history`

**Query Parameters:**
- `limit` (optional, default: 50): Number of transactions to return
- `skip` (optional, default: 0): Number of transactions to skip (for pagination)

**Example Response:**
```json
{
  "success": true,
  "data": [...],
  "total": 150,
  "limit": 50,
  "skip": 0
}
```

### 3. Get Transaction by ID
**GET** `/transactions/:id`

**Example Request:**
```bash
GET /api/transactions/65a1b2c3d4e5f6g7h8i9j0k1
```

### 4. Create Transaction
**POST** `/transactions`

**Request Body:**
```json
{
  "type": "expense",
  "amount": 500,
  "description": "Lunch with team",
  "category": "food",
  "division": "office",
  "account": "Cash",
  "date": "2024-01-15T12:30:00.000Z"
}
```

**Required Fields:**
- `type`: Must be `income` or `expense`
- `amount`: Must be greater than 0
- `description`: Cannot be empty
- `category`: Category name
- `division`: Must be `office` or `personal`
- `account`: Account name

**Optional Fields:**
- `date`: Transaction date (defaults to current date/time)

### 5. Update Transaction
**PUT** `/transactions/:id`

**Note:** Transactions can only be updated within 12 hours of creation.

**Request Body:** (All fields optional)
```json
{
  "amount": 600,
  "description": "Updated description"
}
```

**Error Response (after 12 hours):**
```json
{
  "success": false,
  "message": "Transaction cannot be edited after 12 hours"
}
```

### 6. Delete Transaction
**DELETE** `/transactions/:id`

**Note:** Transactions can only be deleted within 12 hours of creation.

---

## Categories API

### 1. Get All Categories
**GET** `/categories`

**Query Parameters:**
- `type` (optional): Filter by type (`income`, `expense`, or `both`)

**Example Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
      "name": "Food",
      "type": "expense",
      "icon": "🍔",
      "color": "#EF4444",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

### 2. Get Category by ID
**GET** `/categories/:id`

### 3. Create Category
**POST** `/categories`

**Request Body:**
```json
{
  "name": "Groceries",
  "type": "expense",
  "icon": "🛒",
  "color": "#10B981"
}
```

**Required Fields:**
- `name`: Category name (must be unique)

**Optional Fields:**
- `type`: `income`, `expense`, or `both` (default: `both`)
- `icon`: Emoji or icon string
- `color`: Hex color code

### 4. Update Category
**PUT** `/categories/:id`

**Request Body:** (All fields optional)
```json
{
  "name": "Updated Name",
  "color": "#3B82F6"
}
```

### 5. Delete Category
**DELETE** `/categories/:id`

---

## Accounts API

### 1. Get All Accounts
**GET** `/accounts`

**Example Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
      "name": "Cash",
      "type": "cash",
      "balance": 5000,
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-15T12:30:00.000Z"
    }
  ]
}
```

### 2. Get Account by ID
**GET** `/accounts/:id`

### 3. Create Account
**POST** `/accounts`

**Request Body:**
```json
{
  "name": "Savings Account",
  "type": "bank",
  "balance": 10000
}
```

**Required Fields:**
- `name`: Account name

**Optional Fields:**
- `type`: `cash`, `bank`, `credit_card`, or `other` (default: `cash`)
- `balance`: Initial balance (default: 0)

### 4. Update Account
**PUT** `/accounts/:id`

**Request Body:** (All fields optional)
```json
{
  "name": "Updated Name",
  "balance": 15000
}
```

### 5. Delete Account
**DELETE** `/accounts/:id`

---

## Transfers API

### 1. Get All Transfers
**GET** `/transfers`

**Query Parameters:**
- `startDate` (optional): Filter from date
- `endDate` (optional): Filter to date

**Example Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
      "fromAccount": "Cash",
      "toAccount": "Bank",
      "amount": 1000,
      "description": "Deposit to bank",
      "date": "2024-01-15T12:30:00.000Z",
      "createdAt": "2024-01-15T12:30:00.000Z"
    }
  ]
}
```

### 2. Get Transfer by ID
**GET** `/transfers/:id`

### 3. Create Transfer
**POST** `/transfers`

**Request Body:**
```json
{
  "fromAccount": "Cash",
  "toAccount": "Bank",
  "amount": 1000,
  "description": "Deposit to bank",
  "date": "2024-01-15T12:30:00.000Z"
}
```

**Required Fields:**
- `fromAccount`: Source account name
- `toAccount`: Destination account name
- `amount`: Transfer amount (must be greater than 0)

**Optional Fields:**
- `description`: Transfer description
- `date`: Transfer date (defaults to current date/time)

**Validation:**
- Source account must have sufficient balance
- Cannot transfer to the same account

---

## Dashboard API

### 1. Get Dashboard Summary
**GET** `/dashboard/summary`

**Query Parameters:**
- `period` (optional): `week`, `month`, or `year` (default: `month`)
- `startDate` (optional): Custom start date (overrides period)
- `endDate` (optional): Custom end date (overrides period)

**Example Request:**
```bash
GET /api/dashboard/summary?period=month
```

**Example Response:**
```json
{
  "success": true,
  "data": {
    "period": "month",
    "income": 50000,
    "expense": 30000,
    "balance": 20000,
    "categoryBreakdown": [
      {
        "_id": {
          "category": "food",
          "type": "expense"
        },
        "total": 5000,
        "count": 15
      }
    ],
    "divisionBreakdown": [
      {
        "_id": {
          "division": "office",
          "type": "expense"
        },
        "total": 15000,
        "count": 25
      }
    ]
  }
}
```

### 2. Get Monthly Breakdown
**GET** `/dashboard/monthly`

**Query Parameters:**
- `year` (optional): Year to get data for (default: current year)

**Example Request:**
```bash
GET /api/dashboard/monthly?year=2024
```

**Example Response:**
```json
{
  "success": true,
  "data": [
    {
      "month": 1,
      "income": 50000,
      "expense": 30000,
      "balance": 20000
    },
    {
      "month": 2,
      "income": 55000,
      "expense": 32000,
      "balance": 23000
    }
    // ... for all 12 months
  ]
}
```

### 3. Get Category Summary
**GET** `/dashboard/category-summary`

**Query Parameters:**
- `startDate` (optional): Start date
- `endDate` (optional): End date

**Example Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "food",
      "totalIncome": 0,
      "totalExpense": 15000,
      "count": 45
    },
    {
      "_id": "salary",
      "totalIncome": 50000,
      "totalExpense": 0,
      "count": 2
    }
  ]
}
```

---

## Common Error Codes

- `400 Bad Request`: Invalid input data
- `404 Not Found`: Resource not found
- `403 Forbidden`: Action not allowed (e.g., editing after 12 hours)
- `500 Internal Server Error`: Server error

---

## Testing with cURL

### Create a Transaction
```bash
curl -X POST http://localhost:5000/api/transactions \
  -H "Content-Type: application/json" \
  -d '{
    "type": "expense",
    "amount": 500,
    "description": "Lunch",
    "category": "food",
    "division": "office",
    "account": "Cash"
  }'
```

### Get Dashboard Summary
```bash
curl http://localhost:5000/api/dashboard/summary?period=month
```

### Create Transfer
```bash
curl -X POST http://localhost:5000/api/transfers \
  -H "Content-Type: application/json" \
  -d '{
    "fromAccount": "Cash",
    "toAccount": "Bank",
    "amount": 1000,
    "description": "Deposit"
  }'
```
