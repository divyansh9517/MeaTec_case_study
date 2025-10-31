# Meatec2 Project

This is a full-stack application with a React frontend and an Express.js backend, using Prisma for database management with MongoDB.

## Local Setup Instructions

### Prerequisites
- Node.js (version 18 or higher)
- npm or yarn
- MongoDB (local or cloud instance)

### Backend Setup
1. Navigate to the `backend` directory:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up environment variables:
   - Create a `.env` file in the `backend` directory
   - Add the following variables:
     ```
     DATABASE_URL="mongodb://localhost:27017/meatec2"  # or your MongoDB connection string
     JWT_SECRET="your-secret-key"
     PORT=5000
     ```

4. Generate Prisma client and run migrations:
   ```
   npx prisma generate
   npx prisma db push
   ```

### Frontend Setup
1. Navigate to the `frontend` directory:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Ensure the backend is running (see below) as the frontend will proxy API requests to `http://localhost:5000`.

## How to Run the Application

### Running the Backend
1. From the `backend` directory:
   ```
   npm run dev
   ```
   This starts the development server with hot reloading on port 5000.

2. For production:
   ```
   npm run build
   npm start
   ```

### Running the Frontend
1. From the `frontend` directory:
   ```
   npm run dev
   ```
   This starts the Vite development server, typically on `http://localhost:5173`.

2. Open your browser and navigate to the provided URL to view the application.

## How to Run Tests and View Coverage

### Backend Tests
The backend currently does not have tests configured. The `test` script in `package.json` is a placeholder.

To add tests:
1. Install testing frameworks like Jest or Mocha.
2. Write test files in a `tests` directory.
3. Update the `test` script in `package.json`.

Example (after setup):
```
npm test
```

For coverage (if using Jest):
```
npm test -- --coverage
```

### Frontend Tests
The frontend does not have tests configured yet.

To add tests:
1. Install Vitest (already in devDependencies) or another testing framework.
2. Write test files alongside components.
3. Run tests with:
   ```
   npm run test
   ```

## API Endpoint Documentation

The API is served from `/api` prefix. All task endpoints require authentication via JWT token in the Authorization header.

### Authentication Endpoints

#### POST /api/auth/register
Register a new user.

**Request Body:**
```json
{
  "username": "string",
  "password": "string"
}
```

**Response:**
```json
{
  "token": "jwt-token"
}
```

#### POST /api/auth/login
Login an existing user.

**Request Body:**
```json
{
  "username": "string",
  "password": "string"
}
```

**Response:**
```json
{
  "token": "jwt-token"
}
```

### Task Endpoints

All task endpoints require `Authorization: Bearer <token>` header.

#### GET /api/tasks
Get all tasks for the authenticated user.

**Response:**
```json
[
  {
    "id": "string",
    "title": "string",
    "description": "string",
    "status": "pending|completed",
    "createdAt": "datetime",
    "updatedAt": "datetime"
  }
]
```

#### POST /api/tasks
Create a new task.

**Request Body:**
```json
{
  "title": "string",
  "description": "string (optional)",
  "status": "pending|completed (optional, defaults to pending)"
}
```

**Response:**
```json
{
  "id": "string",
  "title": "string",
  "description": "string",
  "status": "string",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

#### PUT /api/tasks/:id
Update an existing task.

**Request Body:**
```json
{
  "title": "string (optional)",
  "description": "string (optional)",
  "status": "pending|completed (optional)"
}
```

**Response:**
```json
{
  "id": "string",
  "title": "string",
  "description": "string",
  "status": "string",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

#### DELETE /api/tasks/:id
Delete a task.

**Response:**
```json
{
  "message": "Task deleted"
}
