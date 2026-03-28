from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List

import models
import schemas
from database import engine, get_db

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="DataPi API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health():
    return {"status": "ok"}


@app.get("/api/spaces", response_model=List[schemas.SpaceOut])
def list_spaces(db: Session = Depends(get_db)):
    spaces = db.query(models.Space).order_by(models.Space.created_at.desc()).all()
    result = []
    for space in spaces:
        post_count = db.query(func.count(models.Post.id)).filter(models.Post.space_id == space.id).scalar()
        result.append(schemas.SpaceOut(
            id=space.id,
            name=space.name,
            description=space.description,
            created_at=space.created_at,
            post_count=post_count,
        ))
    return result


@app.post("/api/spaces", response_model=schemas.SpaceOut, status_code=201)
def create_space(payload: schemas.SpaceCreate, db: Session = Depends(get_db)):
    existing = db.query(models.Space).filter(models.Space.name == payload.name).first()
    if existing:
        raise HTTPException(status_code=409, detail="Space with this name already exists")
    space = models.Space(name=payload.name, description=payload.description)
    db.add(space)
    db.commit()
    db.refresh(space)
    return schemas.SpaceOut(id=space.id, name=space.name, description=space.description,
                            created_at=space.created_at, post_count=0)


@app.get("/api/spaces/{space_id}", response_model=schemas.SpaceDetail)
def get_space(space_id: int, db: Session = Depends(get_db)):
    space = db.query(models.Space).filter(models.Space.id == space_id).first()
    if not space:
        raise HTTPException(status_code=404, detail="Space not found")
    posts = db.query(models.Post).filter(models.Post.space_id == space_id)\
               .order_by(models.Post.created_at.desc()).all()
    return schemas.SpaceDetail(
        id=space.id,
        name=space.name,
        description=space.description,
        created_at=space.created_at,
        post_count=len(posts),
        posts=[schemas.PostOut.model_validate(p) for p in posts],
    )


@app.post("/api/spaces/{space_id}/posts", response_model=schemas.PostOut, status_code=201)
def create_post(space_id: int, payload: schemas.PostCreate, db: Session = Depends(get_db)):
    space = db.query(models.Space).filter(models.Space.id == space_id).first()
    if not space:
        raise HTTPException(status_code=404, detail="Space not found")
    post = models.Post(space_id=space_id, author_name=payload.author_name, content=payload.content)
    db.add(post)
    db.commit()
    db.refresh(post)
    return post
