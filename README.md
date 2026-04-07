# Simple Inventory Management System Backend

This project is a Simple Inventory Management System Backend built using Node.js and Express. It uses an in-memory array for data storage to handle RESTful API operations.

## Capabilities

- **Inventory CRUD**:
  - Add items (POST `/api/inventory`)
  - Fetch all items (GET `/api/inventory`)
  - Fetch single item (GET `/api/inventory/:id`)
  - Update item (PUT `/api/inventory/:id`)
  - Delete items (DELETE `/api/inventory/:id`)
- **Querying**: Filtering by category or quantity, and searching by item name.
- **Data storage**: Arrays in memory.
- **Validation**: Middleware for request validation.
- **Error Handling**: Centralized error handling.
- **No DB**: Runs completely without an external datebase.

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

## Example Endpoints

### 1. Get All Items & Filtering
```
GET /api/inventory
GET /api/inventory?category=electronics
GET /api/inventory?quantity=10
GET /api/inventory?search=laptop
```

### 2. Create Item (POST `/api/inventory`)
**Body:**
```json
{
  "name": "Gaming Laptop",
  "category": "electronics",
  "quantity": 10,
  "price": 1200
}
```

### 3. Update Item (PUT `/api/inventory/:id`)
**Body:**
```json
{
  "name": "Gaming Laptop 2",
  "category": "electronics",
  "quantity": 8,
  "price": 1500
}
```
