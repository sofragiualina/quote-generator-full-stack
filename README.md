# Full-Stack Quote Generator

A full-stack quote generator created as part of the CodeYourFuture Software Development Course, Decomposition Sprint 1.

## Features

- Display a random quote and its author.
- Request a new quote using a button.
- Retrieve quotes using a GET request.
- Add new quotes using a POST request.

## Technologies

- HTML
- CSS
- JavaScript
- Node.js
- Express
- CORS

## How to run locally

### Backend

Navigate to the backend folder:

```bash
cd backend
npm install
node index.js
```

The backend runs on http://localhost:3000.

### Frontend

Open `frontend/index.html` using Live Server in VS Code.

## Backend statefulness

New quotes are stored in memory while the server is running.
When the server restarts, newly added quotes are lost.

## What I learned

- Connecting a frontend to a backend.
- Using the Fetch API.
- Understanding HTTP requests and responses.
- Working with GET and POST requests.
- Understanding backend statefulness and its limitations.
