from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel, Field


class PostCreate(BaseModel):
    author_name: str = Field(..., min_length=1, max_length=100)
    content: str = Field(..., min_length=1, max_length=1000)


class PostOut(BaseModel):
    id: int
    author_name: str
    content: str
    created_at: datetime

    model_config = {"from_attributes": True}


class SpaceCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=100)
    description: Optional[str] = Field(None, max_length=500)


class SpaceOut(BaseModel):
    id: int
    name: str
    description: Optional[str]
    created_at: datetime
    post_count: int = 0

    model_config = {"from_attributes": True}


class SpaceDetail(SpaceOut):
    posts: List[PostOut] = []
