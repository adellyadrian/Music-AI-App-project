from pydantic import BaseModel, Field
# mood create-i nman stexcel register create, login maser

class MoodCreate(BaseModel):
    mood: str = Field(min_length=2, max_length=20)

class UserCreate(BaseModel):
    username: str
    password: str
    
class ResponseSchema(BaseModel):
    id: int
    mood: str

class LoginRequest(BaseModel):
    username: str
    password: str