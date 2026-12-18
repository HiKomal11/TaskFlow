# TaskFlow – Personal Task Manager

TaskFlow is a full-stack task management application built using the MERN stack. It helps users organise their daily work, manage task priorities, track progress, and monitor deadlines through a simple dashboard.

## Features

### Authentication and Security
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected task management routes.
- Users can access and manage only their own tasks.

### Task Management
- Create, view, edit, and delete tasks.
- Update task titles and descriptions.
- Change task status:
  - Pending
  - In Progress
  - Completed
- Change task priority:
  - Low
  - Medium
  - High
- Set and update optional due dates.
- Highlight overdue tasks.

### Search and Dashboard
- Search tasks by title.
- Case-insensitive search with debounced input.
- Filter tasks by status and priority.
- Dashboard displaying task counts by status.
- Loading, error, and empty states.

### Validation and Error Handling
- Frontend and backend input validation.
- Server-side task validation using Mongoose.
- Consistent JSON error responses.
- Handling of invalid task IDs and unauthorised requests.

## Technologies Used

| Area | Technologies |
|---|---|
| Frontend | React, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JSON Web Tokens (JWT), bcrypt |
| API Testing | Postman |
| Development Tools | Visual Studio Code, CodeZero, Git, GitHub |

## Application Architecture

```text
                  TaskFlow Application

       React + Vite Frontend
       ├── Authentication
       ├── Task Form
       ├── Dashboard
       ├── Search and Filters
       └── Task List
                 |
                 | HTTP / JSON
                 v
          Express + Node.js
          ├── Authentication Routes
          ├── Task Routes
          ├── Controllers
          ├── Authentication Middleware
          └── Error Handling Middleware
                 |
                 | Mongoose
                 v
             MongoDB Atlas
          ├── User Collection
          └── Task Collection
```

## Project Structure

```text
taskflow/
├── client/
│   └── src/
│       ├── api/
│       │   └── tasks.js
│       ├── components/
│       │   ├── AuthForm.jsx
│       │   ├── Dashboard.jsx
│       │   ├── Filters.jsx
│       │   ├── TaskForm.jsx
│       │   └── TaskList.jsx
│       ├── App.jsx
│       ├── main.jsx
│       └── index.css
│
├── server/
│   └── src/
│       ├── config/
│       │   └── db.js
│       ├── controllers/
│       │   ├── authController.js
│       │   └── taskController.js
│       ├── middleware/
│       │   ├── auth.js
│       │   └── errorHandler.js
│       ├── models/
│       │   ├── User.js
│       │   └── Task.js
│       ├── routes/
│       │   ├── authRoutes.js
│       │   └── taskRoutes.js
│       └── server.js
│
├── postman/
│   └── TaskFlow.postman_collection.json
│
├── screenshots/
│   └── code0/
│
├── CODE0_USAGE.md
├── README.md
└── .gitignore
```

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm
- MongoDB Atlas account
- Git
- Visual Studio Code (recommended)

Create a MongoDB Atlas cluster, create a database user, and allow your development IP address under Network Access.

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/taskflow.git
cd taskflow
```

Replace `YOUR_USERNAME` with your GitHub username.

### 2. Set up the backend

Open a terminal in the project root:

```powershell
cd server
npm install
Copy-Item .env.example .env
```

Open `server/.env` locally and configure the required environment variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_private_random_secret
```

Use your own MongoDB connection string and a strong private JWT secret. Never commit the actual `.env` file.

Start the backend:

```powershell
npm run dev
```

The backend runs at:

`http://localhost:5000`

Health check:

`http://localhost:5000/api/health`

### 3. Set up the frontend

Open a second terminal in the project root:

```powershell
cd client
npm install
npm run dev
```

The frontend runs at:

`http://localhost:5173`

If your local frontend API configuration requires it, set `VITE_API_URL` in the frontend environment to the backend API base URL.

## REST API Documentation

The backend API uses the `/api` prefix.

### Authentication Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate an existing user |
| GET | `/api/auth/me` | Get the currently authenticated user |

### Task Routes

All task routes require a valid JWT access token in the Authorization header.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve the authenticated user's tasks |
| GET | `/api/tasks/stats` | Retrieve task counts by status |
| GET | `/api/tasks/:id` | Retrieve a specific task |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update an existing task |
| PATCH | `/api/tasks/:id` | Partially update an existing task |
| DELETE | `/api/tasks/:id` | Delete a task |

### Other Route

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend health |

### Example Task Request Body

```json
{
  "title": "Complete project documentation",
  "description": "Update the TaskFlow README",
  "status": "In Progress",
  "priority": "High",
  "dueDate": "2026-12-31"
}
```

Supported status values: `Pending`, `In Progress`, `Completed`.

Supported priority values: `Low`, `Medium`, `High`.

The due date is optional.

### Authentication Header

For protected task endpoints, send the JWT token as:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

### Error Handling

The API returns JSON error responses with an appropriate HTTP status code and an error message. Validation failures, unauthorised requests, missing resources, and server errors are handled by the backend error-handling middleware.

## Testing with Postman

The Postman collection is available at:

`postman/TaskFlow.postman_collection.json`

To test the backend:

1. Start the backend server.
2. Import the Postman collection.
3. Register a user or log in.
4. Use the returned authentication token for protected task requests.
5. Test task creation, retrieval, updates, deletion, filtering, and validation errors.

The collection includes task API requests and a validation-failure example.

## Screenshots

Application screenshots can be added to the `screenshots/` directory to demonstrate the user interface and important workflows.

CodeZero activity screenshots are available in `screenshots/code0/`.

## AI-Assisted Development Experience – CodeZero

CodeZero was used as an AI-assisted development and code-review tool. It helped with understanding the existing codebase, reviewing implementation quality, examining security and edge cases, and preparing a testing strategy.

Four activities were completed:

### Activity 1 – Project Architecture and Source Code Understanding

- Traced the React rendering and component communication flow.
- Examined task submission and frontend API communication.
- Reviewed Express routes, controllers, middleware, and MongoDB integration.
- Explored authentication and JWT protection.

**Evidence:**

![Activity 1 – Architecture Review](screenshots/code0/activity-01-01.png)

![Activity 1 – Frontend Flow](screenshots/code0/activity-01-02.png)

![Activity 1 – Backend Flow](screenshots/code0/activity-01-03.png)

### Activity 2 – Code Quality and Validation Review

- Reviewed frontend and backend task validation.
- Examined task status, priority, and due-date handling.
- Reviewed user-level task access restrictions.
- Identified potential improvements in security, error handling, and scalability.

**Evidence:**

![Activity 2 – Code Quality Review](screenshots/code0/activity-02-01.png)

![Activity 2 – Validation Review](screenshots/code0/activity-02-02.png)

![Activity 2 – Improvement Suggestions](screenshots/code0/activity-02-03.png)

### Activity 3 – Error Handling, Security and Edge-Case Review

- Examined database connection failure handling.
- Reviewed invalid credentials and JWT authentication failures.
- Examined protection against cross-user task access.
- Reviewed invalid input, API errors, and frontend loading and error states.
- Identified potential reliability and security improvements.

**Evidence:**

![Activity 3 – Error Handling](screenshots/code0/activity-03-01.png)

![Activity 3 – Security Review](screenshots/code0/activity-03-02.png)

![Activity 3 – Edge Cases](screenshots/code0/activity-03-03.png)

### Activity 4 – Testing Plan and Coverage Review

- Prepared test cases for registration and login.
- Covered JWT authentication and protected routes.
- Reviewed task creation, editing, status changes, priority changes, and deletion.
- Prepared search, filtering, and dashboard test cases.
- Identified negative, boundary-value, and edge-case scenarios.
- Considered manual Postman testing and future automated testing.

**Evidence:**

![Activity 4 – Authentication Testing](screenshots/code0/activity-04-01.png)

![Activity 4 – Task Management Testing](screenshots/code0/activity-04-02.png)

![Activity 4 – Dashboard and Edge-Case Testing](screenshots/code0/activity-04-03.png)

For detailed activity descriptions and independent review notes, see [`CODE0_USAGE.md`](CODE0_USAGE.md).

**Note:** CodeZero was used for analysis and review. It did not modify project files or execute the proposed test cases. Runtime testing should be documented separately from the testing plan.

## Future Improvements

- Automated backend testing using Jest and Supertest.
- Additional date validation and edge-case coverage.
- Authentication rate limiting.
- Pagination for larger task collections.
- Further security and accessibility improvements.

## Publishing to GitHub

After checking that environment files and dependencies are excluded by `.gitignore`, publish the project:

```bash
git add .
git commit -m "Build TaskFlow MERN task manager"
git branch -M main
git remote add origin https://github.com/HiKomal11/taskflow.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

**Important:** Never commit `.env` files, database credentials, JWT secrets, or `node_modules/`.