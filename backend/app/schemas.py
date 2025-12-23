from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class ContactCreate(BaseModel):
    name: str
    email: str
    subject: Optional[str] = None
    message: str


class ContactOut(BaseModel):
    id: int
    name: str
    email: str
    subject: Optional[str] = None
    message: str
    created_at: datetime

    class Config:
        orm_mode = True
