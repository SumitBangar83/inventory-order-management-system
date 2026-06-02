# Inventory & Order Management System

A complete Full Stack SaaS-style Inventory & Order Management System.

## Technology Stack

**Backend**: FastAPI, SQLAlchemy, PostgreSQL
**Frontend**: React, TypeScript, Vite, Material UI, Axios, React Router

## Setup Instructions

### 1. Database Setup

Ensure you have PostgreSQL installed and running.
Create a database named `inventory_db` (or whatever you configure in your `.env` file).

### 2. Backend Setup

Navigate to the `backend` directory:
```bash
cd backend
```

Create a virtual environment:
```bash
python -m venv venv
venv\Scripts\activate
```

Install dependencies:
```bash
pip install -r requirements.txt
```

Set up Environment Variables:
Copy `.env.example` to `.env` and adjust the `DATABASE_URL` if needed.
```bash
cp .env.example .env
```

Run the Backend server:
```bash
uvicorn app.main:app --reload --port 8000
```
The API Swagger UI will be available at: http://localhost:8000/api/docs

*(Note: Database tables are automatically created on startup).*

### 3. Frontend Setup

Open a new terminal and navigate to the `frontend` directory:
```bash
cd frontend
```

Install dependencies:
```bash
npm install
```

Start the Development server:
```bash
npm run dev
```
The frontend will be available at: http://localhost:5173
