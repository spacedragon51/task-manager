Task Manager – MERN Stack Application
Overview

The Task Manager Application is a full-stack web application built using the MERN stack (MongoDB, Express.js, React/Next.js, Node.js). It allows users to create, view, update, complete, and delete tasks efficiently with a clean and responsive user interface.

The project demonstrates RESTful API design, database integration using Mongoose, and frontend state management with React hooks.

Features

• Create new tasks with title, description, status, and due date

• View all tasks in a structured list

• Edit existing tasks

• Mark tasks as completed

• Delete tasks

• RESTful API backend

• MongoDB database integration

• Environment variable configuration

• Scalable and modular code structure

Tech Stack

Frontend

• Next.js (React)

• TypeScript

• Tailwind CSS

• Fetch API

Backend

• Node.js

• Express.js

• MongoDB

• Mongoose

• CORS

• dotenv

Project Structure
task-manager/
│
├── backend/
│   ├── Database/
│   │   ├── connectDB.js
│   │   └── taskSchema.js
│   ├── server.js
│   ├── .env
│   └── package.json
│
├── frontend/
│   ├── app/
│   ├── components/
│   ├── package.json
│   └── next.config.js
│
└── README.md

Environment Variables

•Create a .env file inside the backend folder:
    PORT=5000
    MONGO_URI=mongodb://127.0.0.1:27017/taskmanager

• Make sure .env is added to .gitignore.

Installation & Setup
    1. Clone the Repository
    git clone https://github.com/your-username/task-manager.git
    cd task-manager

    2. Backend Setup
    cd backend
    npm install


Start the backend server:
    npm start

Server will run at:
    http://localhost:5000

3. Frontend Setup
    cd frontend
    npm install
    npm run dev

Frontend will run at:
    http://localhost:3000

API Endpoints
    • Get all tasks
        GET /tasks

    • Create a task
        POST /tasks

    • Update a task by ID
        PUT /tasks/:id

    •Delete a task by ID
        DELETE /tasks/:id

Deployment Guide
    Backend Deployment (Render / Railway)

        • Push code to GitHub

        • Create a new Web Service

        • Set environment variables:

    MONGO_URI

    PORT

    Set start command:

    npm start


    Deploy

    Frontend Deployment (Vercel)

        • Import the repository into Vercel

        • Select the frontend folder

        • Set environment variable:

    NEXT_PUBLIC_API_URL=https://your-backend-url/tasks


    Deploy

    Git Ignore Configuration

    Add the following to .gitignore:

    node_modules/
    .env
    .next/
    dist/
    build/

Common Issues & Fixes
    • MongoDB URI Undefined

    Ensure:

    • .env file exists

    • dotenv.config() is called before using process.env

    • Correct variable name is used

    • Edit Task Not Updating

    • Ensure _id is a string (MongoDB ObjectId)

    • Do not overwrite _id during updates

    • Backend should return the updated document using { new: true }

Future Enhancements

    • Authentication & Authorization

    • User-specific tasks

    • Search & filter functionality

    • Task priority levels

    • Drag-and-drop task management