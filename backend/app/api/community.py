from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, desc
from typing import List
import uuid

from app.database import get_db
from app.models.community import CommunityPost, CommunityComment
from app.models.user import User
from app.schemas.community import (
    CommunityPostCreate,
    CommunityPostResponse,
    CommunityCommentBase,
    CommunityCommentResponse
)
from app.services.auth_service import get_current_user

router = APIRouter(prefix="/community", tags=["Community Forum"])

@router.get("/posts", response_model=List[CommunityPostResponse])
async def get_posts(db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(CommunityPost).order_by(desc(CommunityPost.created_at))
    )
    posts = result.scalars().all()
    
    response = []
    for post in posts:
        # Load comments
        comments_res = await db.execute(
            select(CommunityComment)
            .where(CommunityComment.post_id == post.id)
            .order_by(CommunityComment.created_at)
        )
        comments = comments_res.scalars().all()

        p_dict = {
            "id": post.id,
            "author_id": post.author_id,
            "author_name": post.author.full_name if post.author else "Gardener",
            "author_avatar": post.author.avatar_url if post.author else None,
            "title": post.title,
            "content": post.content,
            "plant_tag": post.plant_tag,
            "image_url": post.image_url,
            "upvotes": post.upvotes,
            "created_at": post.created_at,
            "comments": [CommunityCommentResponse.model_validate(c) for c in comments]
        }
        response.append(CommunityPostResponse(**p_dict))

    return response

@router.post("/posts", response_model=CommunityPostResponse)
async def create_post(
    post_in: CommunityPostCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    post_id = f"post_{uuid.uuid4().hex[:12]}"
    post = CommunityPost(
        id=post_id,
        author_id=current_user.id,
        title=post_in.title,
        content=post_in.content,
        plant_tag=post_in.plant_tag,
        image_url=post_in.image_url,
        upvotes=1
    )
    db.add(post)
    await db.commit()
    await db.refresh(post)

    return CommunityPostResponse(
        id=post.id,
        author_id=current_user.id,
        author_name=current_user.full_name,
        author_avatar=current_user.avatar_url,
        title=post.title,
        content=post.content,
        plant_tag=post.plant_tag,
        image_url=post.image_url,
        upvotes=post.upvotes,
        created_at=post.created_at,
        comments=[]
    )

@router.post("/posts/{post_id}/comments", response_model=CommunityCommentResponse)
async def add_comment(
    post_id: str,
    comment_in: CommunityCommentBase,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    result = await db.execute(select(CommunityPost).where(CommunityPost.id == post_id))
    post = result.scalars().first()
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")

    comment_id = f"cmt_{uuid.uuid4().hex[:12]}"
    comment = CommunityComment(
        id=comment_id,
        post_id=post_id,
        author_name=current_user.full_name,
        author_avatar=current_user.avatar_url,
        content=comment_in.content
    )
    db.add(comment)
    await db.commit()
    await db.refresh(comment)

    return CommunityCommentResponse.model_validate(comment)

@router.post("/posts/{post_id}/upvote")
async def upvote_post(post_id: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(CommunityPost).where(CommunityPost.id == post_id))
    post = result.scalars().first()
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    post.upvotes += 1
    await db.commit()
    return {"upvotes": post.upvotes}
