from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware


from backend.routers.mood_router import router as mood_router
from backend.database import engine
from backend.models import Base
from backend.routers.auth_router import router as auth_router

Base.metadata.create_all(bind=engine)

app = FastAPI()

    
app.include_router(auth_router)
app.include_router(mood_router, prefix="/mood")


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def greet():
    return {"message": "Hello, API is working"}