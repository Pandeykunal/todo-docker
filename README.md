# Full-Stack Todo Application

A full-stack Todo application built using **React, FastAPI, SQLAlchemy, and PostgreSQL**. It allows users to manage daily tasks with a simple and responsive interface.

## Features

- Add new tasks with a title and description.
- View all tasks.
- Mark tasks as completed or pending.
- Delete tasks.
- Store tasks persistently in PostgreSQL.
- REST API integration between frontend and backend.

## Tech Stack

| Technology | Purpose |
|---|---|
| React + Vite | Frontend |
| Python + FastAPI | Backend |
| SQLAlchemy | ORM |
| PostgreSQL | Database |
| pgAdmin 4 | Database management |

## Project Structure

```text
todo-docker/
├── backend/
│   ├── main.py
│   ├── database.py
│   ├── models.py
│   ├── schemas.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   ├── package.json
│   └── ...
│
└── .gitignore
```

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd todo-docker
```

### 2. Backend Setup

```bash
cd backend
python -m venv venv
```

Activate the virtual environment:

**Windows:**
```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file inside the backend folder:

```env
DATABASE_URL=postgresql+psycopg://postgres:YOUR_PASSWORD@localhost:5432/todo_db
```

Make sure PostgreSQL is running and the `todo_db` database exists.

Start the backend:

```bash
uvicorn main:app --reload
```

Backend URL: `http://127.0.0.1:8000`

API Documentation: `http://127.0.0.1:8000/docs`

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://127.0.0.1:8000
```

Start the frontend:

```bash
npm run dev
```

Frontend URL: `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/todos` | Retrieve all tasks |
| POST | `/todos` | Create a new task |
| PATCH | `/todos/{id}` | Update task status |
| DELETE | `/todos/{id}` | Delete a task |

## Future Improvements

- Edit existing tasks.
- Search and filter tasks.
- User authentication.
- Docker-based deployment.

---

**Built as a hands-on full-stack development project to practice frontend development, REST APIs, database integration, and backend development.**
