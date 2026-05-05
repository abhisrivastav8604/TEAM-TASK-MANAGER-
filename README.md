# Team Task Manager

A robust, production-quality full-stack application for managing team projects and tasks. Built with the MERN stack (MongoDB, Express, React, Node.js) + Vite and TailwindCSS.

## Features
- **Role-Based Access Control**: Separate views and permissions for Admins and Members.
- **Project Management**: Admins can create projects and assign members.
- **Task Tracking**: Interactive task board (Todo, In Progress, Done).
- **Dashboard**: Real-time stats showing total, pending, completed, and overdue tasks.
- **Secure Authentication**: JWT-based auth with bcrypt hashed passwords.
- **Responsive UI**: Clean, modern interface built with TailwindCSS.

## Tech Stack
- **Frontend**: React, Vite, TailwindCSS, Zustand (State), React Router, Axios.
- **Backend**: Node.js, Express, Mongoose, JWT.
- **Database**: MongoDB (Atlas ready).

## Setup Instructions

### 1. Prerequisites
- Node.js (v18+)
- MongoDB (Local or Atlas)

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file in the `backend` folder:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
NODE_ENV=development
```
Run the server:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```
Ensure `src/api/axios.js` points to your backend URL (`http://localhost:5000/api`).
Run the client:
```bash
npm run dev
```

## Deployment Guide (Railway & Vercel)

### Backend (Railway)
1. Push your code to GitHub.
2. Sign in to [Railway](https://railway.app/).
3. Click "New Project" -> "Deploy from GitHub repo".
4. Select your repository.
5. Add Environment Variables (`MONGO_URI`, `JWT_SECRET`, `PORT=5000`) in the Railway dashboard.
6. (Important) Ensure your `package.json` has a `start` script: `"start": "node server.js"`.
7. Railway will automatically build and deploy. Copy the provided public URL.

### MongoDB Atlas
1. Create a free cluster on MongoDB Atlas.
2. Add your IP to the Network Access whitelist (or allow all `0.0.0.0/0` for Railway).
3. Get the connection string and update your Railway env variable.

### Frontend (Vercel)
1. Update `src/api/axios.js` to use the Railway backend URL instead of `localhost`.
2. Connect your repo to Vercel.
3. Select the `frontend` directory as the Root Directory in Vercel project settings.
4. Deploy!

## API Structure
- `POST /api/auth/login` - Authenticate
- `POST /api/auth/register` - Register
- `GET /api/projects` - Get user projects
- `POST /api/projects` - Create project (Admin)
- `GET /api/tasks` - Get tasks
- `PUT /api/tasks/:id` - Update task status

## License
MIT
