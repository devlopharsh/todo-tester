#  Task Tracker Web Application

A cheerful, production-ready task tracker built with the MERN stack to help you organize your day with a little extra sparkle. ✨

##  What this app does

- Create, update, delete, and view tasks with ease
- Filter and sort tasks by status, due date, and creation time
- Enjoy a responsive, modern UI crafted with React and Tailwind CSS
- Save everything securely through a MongoDB-powered API with validation and friendly error handling

##  Project Structure

- backend/: Express.js + MongoDB API
- frontend/: Vite + React + Tailwind CSS client

##  Quick Start

### Backend Setup

1. Open the backend folder
2. Install dependencies:
   ```bash
   npm install
   ```
3. Make sure your environment variables are set in the backend .env file:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/task-tracker
   CORS_ORIGIN=http://localhost:5173
   ```
4. Start the backend server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Open the frontend folder
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite app:
   ```bash
   npm run dev
   ```

##  Tech Stack

- React
- Vite
- Tailwind CSS
- Node.js
- Express.js
- MongoDB
- Mongoose

##  Production Notes

- Set your deployed frontend URL in the backend CORS_ORIGIN environment variable
- For single-host deployment, you can serve the built frontend from the backend
- Keep your MongoDB URI safe and never commit secrets to version control

##  Happy Tasking

Whether you are planning a productive day or wrangling a giant to-do list, this app is here to make your workflow feel a little lighter and a lot more lovely. 
