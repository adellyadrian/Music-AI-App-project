from fastapi import APIRouter, Depends
from backend.database import get_db
from backend.models import Mood
from sqlalchemy.orm import Session
from backend.schemas import MoodCreate, ResponseSchema


router = APIRouter()

@router.get("/")
def get_all_moods(db: Session = Depends(get_db)):
    moods = db.query(Mood).all()
    return [{"id": m.id, "mood": m.mood} for m in moods]


@router.post("/", response_model=ResponseSchema)
def create_mood(data: MoodCreate, db: Session = Depends(get_db)):
    new_mood = Mood(mood=data.mood)
    db.add(new_mood)
    db.commit()
    db.refresh(new_mood)
    return {"id": new_mood.id, "mood": new_mood.mood}

