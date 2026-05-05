# Demo Script: Team Task Manager

**Duration: ~3 minutes**

## 1. Introduction (0:30)
"Hello! This is my submission for the Team Task Manager assignment at AntiGravity. I've built a full-stack application using the MERN stack with Vite and TailwindCSS for a highly responsive frontend. The architecture strictly follows the MVC pattern on the backend with secure JWT authentication and role-based access control."

## 2. Authentication & Roles (0:45)
"Let's start by logging in. The system supports two roles: Admin and Member. 
I'll log in as an Admin first. The backend immediately validates my credentials, issues an HttpOnly JWT (or stores it securely via Zustand persist), and routes me to the Dashboard."

## 3. Dashboard & Stats (0:30)
"Here on the Dashboard, you can see real-time statistics: Total Tasks, Completed, Pending, and Overdue. These are dynamically calculated by an aggregation endpoint on the backend, respecting the user's role. Since I'm an Admin, I see stats across the projects I own."

## 4. Projects & Tasks (0:45)
"Moving to the Projects view, Admins can create new workspaces and add members.
If we switch to the Task Board, you'll see a kanban-style layout. We can change task statuses from 'Todo' to 'In Progress' or 'Done'. The backend validates these transitions, ensuring that members can only update tasks they are assigned to or projects they belong to."

## 5. Architecture & Deployment (0:30)
"Under the hood, the backend uses Mongoose for relational data modeling between Users, Projects, and Tasks. The application is deployed with the Backend running on Railway, connected to a MongoDB Atlas cluster, and the Frontend is hosted on Vercel. CORS is configured securely, and environment variables manage the connection seamlessly."

"Thank you for reviewing my code, I look forward to discussing the architecture further!"
