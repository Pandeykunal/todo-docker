# Full-Stack Todo Application

A full-stack Todo application built using **React, FastAPI, SQLAlchemy, PostgreSQL, and Docker**. This project was developed as a hands-on learning journey covering full-stack development and Docker fundamentals through production-oriented containerization.

## Features

- Add new tasks with a title and description.
- View all tasks.
- Mark tasks as completed or pending.
- Delete tasks.
- Store tasks persistently in PostgreSQL.
- REST API integration between frontend and backend.
- Containerized frontend and backend.
- Multi-stage Docker builds for optimized production images.
- Docker volumes for persistent database storage.
- Docker networks for communication between containers.

## Tech Stack

| Technology | Purpose |
|---|---|
| React + Vite | Frontend |
| Python + FastAPI | Backend |
| SQLAlchemy | ORM |
| PostgreSQL | Database |
| pgAdmin 4 | Database management |
| Docker | Containerization |
| Docker Compose | Multi-container orchestration |
| Nginx | Production frontend server |

## Project Structure

```text
todo-docker/
│
├── backend/
│   ├── main.py
│   ├── database.py
│   ├── models.py
│   ├── schemas.py
│   ├── requirements.txt
│   └── Dockerfile
│
├── frontend/
│   ├── src/
│   ├── package.json
│   ├── Dockerfile
│   └── ...
│
├── .gitignore
└── README.md
```

## Getting Started

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
cd todo-docker
```

### 2. Backend Setup

```bash
cd backend
python -m venv venv
```

Activate the virtual environment.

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

## Docker Learning Journey

The project was developed through seven practical phases, progressing from basic Docker concepts to production-oriented containerization.

| Phase | Topic | Implementation |
|---|---|---|
| Phase 1 | Docker Fundamentals | Understanding images, containers, Docker workflow and basic commands |
| Phase 2 | Backend Dockerization | Created Dockerfile and containerized FastAPI backend |
| Phase 3 | Frontend Dockerization | Created Dockerfile and containerized React frontend |
| Phase 4 | PostgreSQL with Docker | Ran PostgreSQL in a container and connected it with the backend |
| Phase 5 | Docker Compose | Orchestrated frontend, backend and database using Docker Compose |
| Phase 6 | Docker Volumes & Networks | Implemented persistent database storage and container networking |
| Phase 7 | Multi-Stage Builds | Optimized frontend and backend images using multi-stage Docker builds |

### Phase 7: Multi-Stage Build Optimization

**Backend:**
- Used a builder stage to install Python dependencies.
- Copied the required dependencies into a lightweight runtime stage.

**Frontend:**
- Used Node.js to install dependencies and build the React application.
- Used Nginx in the final stage to serve the production build.

**Result:** Reduced the frontend production image size significantly by excluding Node.js and development dependencies from the final image.

## Docker Concepts Implemented

- Docker images and containers.
- Dockerfile instructions and image tagging.
- Container lifecycle management.
- Docker networks and volumes.
- Docker Compose orchestration.
- Multi-stage Docker builds.
- Nginx-based frontend serving.
- Container-to-container communication.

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
- Cloud deployment.
- CI/CD pipeline integration.

---

**Built as a hands-on Full-Stack and DevOps learning project to practice frontend development, REST APIs, database integration, Docker containerization, networking, persistent storage, orchestration, and image optimization.**
