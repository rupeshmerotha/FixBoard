# FixBoard - Service Request Board

A production-grade full-stack CRUD application for managing service requests. Features a clean, decoupled architecture with a Node.js/Express backend and a Next.js frontend, utilizing a modern, minimalist SaaS-style UI design.

## Project Structure
- `/backend` - Node.js Express API and MongoDB models
- `/frontend` - Next.js (App Router) and Tailwind CSS UI

---

## Setup Instructions

### 1. Prerequisites
- Node.js installed (v18+ recommended)
- MongoDB running locally or a MongoDB Atlas connection string

### 2. Environment Variables
You will need to create two environment files.

**Backend (`/backend/.env`)**
Create a `.env` file in the `backend/` directory with the following variables:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/fixboard  # Or your MongoDB Atlas URI
FRONTEND_URL=http://localhost:3000
```

**Frontend (`/frontend/.env`)**
Create a `.env` file in the `frontend/` directory with the following variable:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

---

## Run Instructions

### 1. Starting the Backend
Open a terminal, navigate to the backend folder, install dependencies, and run the development server. Optionally, run the seed script to populate mock data.

```bash
cd backend
npm install
npm run seed      # (Optional) Populates database with sample service requests
npm run dev
```
The backend will run on `http://localhost:5000`.

### 2. Starting the Frontend
Open a new, separate terminal, navigate to the frontend folder, install dependencies, and run the development server.

```bash
cd frontend
npm install
npm run dev
```
The frontend will be available at `http://localhost:3000`. 

Open your browser to `http://localhost:3000` to interact with the application!
