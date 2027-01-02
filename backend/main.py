from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

import models
import schemas

from database import engine, Base, get_db


# Create database tables
Base.metadata.create_all(bind=engine)


# Initialize FastAPI
app = FastAPI()


# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
    "http://localhost:5173",
    "http://localhost:5174"
],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {"message": "Todo API is running"}


# GET: Retrieve all todos
@app.get("/todos", response_model=list[schemas.TodoResponse])
def get_todos(db: Session = Depends(get_db)):

    todos = db.query(models.Todo).order_by(
        models.Todo.created_at.desc()
    ).all()

    return todos


# POST: Create a new todo
@app.post("/todos", response_model=schemas.TodoResponse, status_code=201)
def create_todo(
    todo: schemas.TodoCreate,
    db: Session = Depends(get_db)
):

    if not todo.title.strip():
        raise HTTPException(
            status_code=422,
            detail="Todo title cannot be empty"
        )

    new_todo = models.Todo(
        title=todo.title.strip(),
        description=todo.description
    )

    db.add(new_todo)
    db.commit()
    db.refresh(new_todo)

    return new_todo


# PATCH: Update completion status
@app.patch("/todos/{todo_id}", response_model=schemas.TodoResponse)
def update_todo(
    todo_id: int,
    todo: schemas.TodoUpdate,
    db: Session = Depends(get_db)
):

    existing_todo = db.query(models.Todo).filter(
        models.Todo.id == todo_id
    ).first()

    if existing_todo is None:
        raise HTTPException(
            status_code=404,
            detail="Todo not found"
        )

    existing_todo.completed = todo.completed

    db.commit()
    db.refresh(existing_todo)

    return existing_todo


# DELETE: Delete a todo
@app.delete("/todos/{todo_id}")
def delete_todo(
    todo_id: int,
    db: Session = Depends(get_db)
):

    todo = db.query(models.Todo).filter(
        models.Todo.id == todo_id
    ).first()

    if todo is None:
        raise HTTPException(
            status_code=404,
            detail="Todo not found"
        )

    db.delete(todo)
    db.commit()

    return {"message": "Todo deleted successfully"}