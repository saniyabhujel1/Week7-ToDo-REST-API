# Week 7 Assignment - To-Do List REST API

A modular REST API built with Node.js, Express, Mongoose, and MongoDB. It stores tasks persistently and provides CRUD endpoints.

## 1. Requirements
- Node.js 18 or later
- MongoDB Community Server running locally, or a MongoDB Atlas cluster
- Postman (optional; an `api.http` file is also included)

## 2. Installation
1. Extract the ZIP file and open the `week7 assignment` folder in VS Code.
2. Open the VS Code terminal in this folder.
3. Install packages:
   ```bash
   npm install
   ```
4. Copy `.env.example` and rename the copy to `.env`.
5. Set `MONGODB_URI` in `.env`. For local MongoDB, the example URI is:
   `mongodb://127.0.0.1:27017/week7_todo_db`
6. For MongoDB Atlas, paste your own cluster connection string into `MONGODB_URI`. Replace the username, password, and database name with your own values. Do not upload `.env` to GitHub.
7. Start the API:
   ```bash
   npm run dev
   ```
8. Visit `http://localhost:5000/`. A welcome JSON message confirms the server is running.

## 3. Environment variables
| Variable | Purpose | Example |
|---|---|---|
| PORT | Server port | 5000 |
| MONGODB_URI | MongoDB connection | mongodb://127.0.0.1:27017/week7_todo_db |
| NODE_ENV | Environment | development |

## 4. API endpoints
Base URL: `http://localhost:5000`

The collection also includes `GET /api/health` for the server/database status and a development-only `GET /api/test-error` route to demonstrate the global 500 handler. The test-error route is disabled in production.

| Method | Endpoint | Purpose | Success |
|---|---|---|---|
| POST | `/api/tasks` | Create a task | 201 |
| GET | `/api/tasks` | List all tasks | 200 |
| GET | `/api/tasks?completed=true` | List completed tasks | 200 |
| GET | `/api/tasks/:id` | Read one task | 200 |
| PATCH | `/api/tasks/:id` | Partially update a task | 200 |
| PUT | `/api/tasks/:id` | Update a task (title required) | 200 |
| DELETE | `/api/tasks/:id` | Delete a task | 200 |

Invalid input returns 400. A valid but missing task returns 404. Unexpected server errors return a generic 500 response.

## 5. Example task JSON
```json
{
  "title": "Complete REST API assignment",
  "description": "Test all task endpoints in Postman",
  "isCompleted": false,
  "dueDate": "2026-12-14T10:00:00.000Z"
}
```

## 6. Postman
Import `postman/Week7-ToDo-API.postman_collection.json` into Postman. Run the Create Task request first. The collection automatically saves the returned task ID in the `taskId` collection variable for the remaining requests.

## 7. Suggested test order
1. Create a task with a valid title (expect 201).
2. Create a task with an empty title (expect 400).
3. Get all tasks (expect 200 and an array).
4. Get completed tasks using `?completed=true`.
5. Get one task using its returned ID (expect 200).
6. Update the task using PATCH (expect 200).
7. Delete the task (expect 200).
8. Request the deleted ID again (expect 404).

## 8. GitHub safety
Commit the source code, README, `.env.example`, `api.http`, and Postman collection. Do not commit `.env`, database credentials, or `node_modules`. The included `.gitignore` excludes these items.

## 9. Notes
This is an educational starter implementation. Before deploying a real multi-user collaborative service, add authentication, authorization, ownership/team access rules, rate limiting, request logging, automated tests, and production secrets management.
