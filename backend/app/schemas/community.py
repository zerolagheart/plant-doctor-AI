from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class CommunityCommentBase(BaseModel):
    content: str

class CommunityCommentResponse(CommunityCommentBase):
    id: str
    post_id: str
    author_name: str
    author_avatar: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True

class CommunityPostCreate(BaseModel):
    title: str
    content: str
    plant_tag: Optional[str] = None
    image_url: Optional[str] = None

class CommunityPostResponse(BaseModel):
    id: str
    author_id: str
    author_name: Optional[str] = "Plant Enthusiast"
    author_avatar: Optional[str] = None
    title: str
    content: str
    plant_tag: Optional[str] = None
    image_url: Optional[str] = None
    upvotes: int
    created_at: datetime
    comments: List[CommunityCommentResponse] = []

    class Config:
        from_attributes = True
