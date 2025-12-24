# MERN (MySQL) CRUD Application

A complete CRUD application using Node.js, Express, MySQL (Sequelize), and React.

## Features
- **Create, Read, Update, Delete** items
- **Search** functionality
- **Pagination** support
- **Premium UI** with dark mode aesthetics
- **Responsive** design

## Prerequisites
- Node.js
- MySQL Server

## Setup Instructions

### 1. Database Setup
1. Open your MySQL client (Workbench, CLI, etc.).
2. Create a new database:
   ```sql
   CREATE DATABASE mern_crud;
   ```
3. Configure the backend connection:
   - Open `server/.env`
   - Update `DB_USER` and `DB_PASS` with your MySQL credentials.
   - Default is `root` with no password.

### 2. Backend Setup
Navigate to the server directory and install dependencies:
```bash
cd server
npm install
```

Start the backend server:
```bash
npm run dev
```
The server will start on **port 5000** and automatically create the necessary tables in your database.

### 3. Frontend Setup
Navigate to the client directory and install dependencies:
```bash
cd client
npm install
```

Start the frontend development server:
```bash
npm run dev
```
The frontend will start on **http://localhost:5173** (or similar).

## API Endpoints
- **GET** `/api/items?page=1&limit=10&search=term`: Get items with pagination and search
- **POST** `/api/items`: Create a new item
- **GET** `/api/items/:id`: Get a single item
- **PUT** `/api/items/:id`: Update an item
- **DELETE** `/api/items/:id`: Delete an item

## Project Structure
- **server/**: Node.js + Express backend
  - **config/**: Database connection
  - **models/**: Sequelize models
  - **controllers/**: Business logic
  - **routes/**: API routes
- **client/**: React frontend
  - **src/components/**: UI components
  - **src/services/**: API calls
