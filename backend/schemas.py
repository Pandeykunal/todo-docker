from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional


class TodoCreate(BaseModel):

    title: str = Field(min_length=1, max_length=200)

    description: Optional[str] = None


class TodoUpdate(BaseModel):

    completed: bool


class TodoResponse(BaseModel):

    id: int
    title: str
    description: Optional[str]
    completed: bool
    created_at: datetime

    class Config:
        from_attributes = True