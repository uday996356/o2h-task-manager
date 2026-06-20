# O2H Task Manager

A full-stack Task Management Portal built for the **O2H Technologies Full Stack Developer Assessment**.

---

## Tech Stack

| Layer    | Technology |
|----------|------------|
| Frontend | React 19, Vite 8, Bootstrap 5.3, Bootstrap Icons 1.11 |
| Backend  | Node.js, Express 4.18 |
| Database | MongoDB, Mongoose 7.6 |
| HTTP     | Axios 1.6 |
| Routing  | React Router DOM 6.21 |

---

## Features

- Dashboard with live statistics — Total, Pending, In Progress, Completed
- Add Task with client-side and server-side validation
- Edit Task via Bootstrap modal — update title, description, and status
- Delete Task with confirmation modal (no accidental deletes)
- Filter by status with live counts on each filter button
- Real-time search across task title and description
- Dark mode toggle via navbar
- Loading spinner while data fetches
- Context-aware empty state messages
- Toast notifications for every success and error action
- Fully responsive — mobile, tablet, and desktop

---

## Prerequisites

- Node.js v18 or above
- MongoDB Community running locally on port 27017
- npm (included with Node.js)

---

## Project Structure

```
project-root/
├── backend/
│   ├── config/
│   │   └── db.js                  # MongoDB connection with error handling
│   ├── controllers/
│   │   └── taskController.js      # CRUD logic for all 4 endpoints
│   ├── models/
│   │   └── Task.js                # Mongoose schema — title, description, status, timestamps
│   ├── routes/
│   │   └── taskRoutes.js          # Express route definitions
│   ├── .env                       # Environment variables (never committed)
│   ├── .env.example               # Template for environment setup
│   ├── package.json
│   └── server.js                  # Express app entry point, middleware, error handlers
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── ConfirmModal.jsx    # Bootstrap modal for delete confirmation
    │   │   ├── EditTaskModal.jsx   # Bootstrap modal form for editing a task
    │   │   ├── EmptyState.jsx      # Empty list placeholder with contextual messages
    │   │   ├── FilterBar.jsx       # Status filter buttons with live counts
    │   │   ├── Loader.jsx          # Centered Bootstrap spinner
    │   │   ├── Navbar.jsx          # Top nav with dark mode toggle button
    │   │   ├── SearchBar.jsx       # Real-time search input with clear button
    │   │   ├── TaskCard.jsx        # Task card — inline status change, edit, delete
    │   │   └── ToastContainer.jsx  # Renders auto-dismissing toast stack
    │   ├── context/
    │   │   └── ToastContext.jsx    # Global toast state via React Context API
    │   ├── hooks/
    │   │   ├── useTasks.js         # Custom hook — fetch, add, edit, remove tasks
    │   │   └── useToast.js         # Custom hook — toast queue with auto-dismiss
    │   ├── pages/
    │   │   ├── AddTask.jsx         # Add task page with validated form
    │   │   └── Dashboard.jsx       # Main page — stats, search, filter, task grid
    │   ├── services/
    │   │   └── taskService.js      # Axios instance and API call functions
    │   ├── App.jsx                 # BrowserRouter, routes, dark mode state
    │   └── main.jsx                # React root, Bootstrap CSS imports
    ├── index.html
    ├── package.json
    └── vite.config.js              # Vite config with /tasks proxy to backend
```

---

## Installation

### Step 1 — Clone the repository

```bash
git clone <repository-url>
cd project-root
```

---

### Step 2 — Backend Setup

```bash
cd backend
npm install
```

Copy the environment template:

```bash
# Windows
copy .env.example .env

# macOS / Linux
cp .env.example .env
```

Default .env values (work out of the box with local MongoDB):

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/o2h_taskmanager
CLIENT_ORIGIN=http://localhost:5173
NODE_ENV=development
```

Start the backend:

```bash
npm run dev     # development — auto-restarts on file changes
npm start       # production
```

Backend runs at: http://localhost:5000

---

### Step 3 — Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: http://localhost:5173

The Vite dev server proxies all /tasks requests to http://localhost:5000 automatically — no CORS issues, no extra config needed.

---

## Environment Variables

| Variable      | Description                           | Default |
|---------------|---------------------------------------|---------|
| PORT          | Port Express listens on               | 5000 |
| MONGO_URI     | MongoDB connection string             | mongodb://localhost:27017/o2h_taskmanager |
| CLIENT_ORIGIN | Allowed CORS origin (frontend URL)    | http://localhost:5173 |
| NODE_ENV      | App environment                       | development |

---

## API Documentation

Base URL: http://localhost:5000

All responses use this envelope:

```json
{
  "success": true,
  "message": "Human readable message",
  "data": {}
}
```

---

### GET /tasks

Fetch all tasks sorted by newest first.

Response 200:
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "64f1a2b3c4d5e6f7a8b9c0d1",
      "title": "Design login page",
      "description": "Create responsive login UI using Figma",
      "status": "In Progress",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T11:00:00.000Z"
    }
  ]
}
```

---

### POST /tasks

Create a new task.

Request body:
```json
{
  "title": "Design login page",
  "description": "Create responsive login UI using Figma",
  "status": "Pending"
}
```

| Field       | Required | Rules |
|-------------|----------|-------|
| title       | Yes      | Min 3 chars, Max 100 chars |
| description | Yes      | Min 5 chars, Max 500 chars |
| status      | No       | Pending / In Progress / Completed. Defaults to Pending |

Response 201:
```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "_id": "64f1a2b3c4d5e6f7a8b9c0d1",
    "title": "Design login page",
    "description": "Create responsive login UI using Figma",
    "status": "Pending",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

Response 400:
```json
{ "success": false, "message": "Title and description are required" }
```

---

### PUT /tasks/:id

Update an existing task. All fields are optional — only provided fields are changed.

URL param: id — MongoDB ObjectId

Request body (any combination):
```json
{
  "title": "Updated title",
  "status": "Completed"
}
```

Response 200:
```json
{
  "success": true,
  "message": "Task updated successfully",
  "data": {
    "_id": "64f1a2b3c4d5e6f7a8b9c0d1",
    "title": "Updated title",
    "description": "Create responsive login UI using Figma",
    "status": "Completed",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T12:00:00.000Z"
  }
}
```

Response 404:
```json
{ "success": false, "message": "Task not found" }
```

Response 400 (invalid ID):
```json
{ "success": false, "message": "Invalid task ID format" }
```

---

### DELETE /tasks/:id

Delete a task permanently.

URL param: id — MongoDB ObjectId

Response 200:
```json
{ "success": true, "message": "Task deleted successfully", "data": {} }
```

Response 404:
```json
{ "success": false, "message": "Task not found" }
```

---

### HTTP Status Code Reference

| Code | Meaning |
|------|---------|
| 200  | OK — request succeeded |
| 201  | Created — resource created |
| 400  | Bad Request — validation failed |
| 404  | Not Found — resource missing |
| 500  | Internal Server Error |

---

## Database Schema

Collection: tasks

| Field       | Type   | Required | Details |
|-------------|--------|----------|---------|
| title       | String | Yes      | Trimmed, min 3, max 100 characters |
| description | String | Yes      | Trimmed, min 5, max 500 characters |
| status      | String | No       | Enum: Pending / In Progress / Completed. Default: Pending. Indexed |
| createdAt   | Date   | Auto     | Set on creation by Mongoose timestamps |
| updatedAt   | Date   | Auto     | Updated on every save by Mongoose timestamps |

---

## Available Scripts

### Backend

| Command     | Description |
|-------------|-------------|
| npm run dev | Start with nodemon — auto-restarts on change |
| npm start   | Start with node — for production |

### Frontend

| Command         | Description |
|-----------------|-------------|
| npm run dev     | Start Vite development server |
| npm run build   | Build production bundle into dist/ |
| npm run preview | Preview production build locally |
| npm run lint    | Run ESLint across all source files |

---

## Security

- CORS restricted to CLIENT_ORIGIN — not open to all origins
- Request body size capped at 10kb to prevent payload attacks
- Error stack traces only visible when NODE_ENV=development
- MongoDB ObjectId validated before every database query
- .env file excluded from version control via .gitignore

---

## Known Limitations

- No authentication — all tasks are publicly accessible
- No server-side pagination — all tasks returned in a single request
- Search and filtering are processed client-side

---

## Author

Developed for the **O2H Technologies Full Stack Developer Assessment**
