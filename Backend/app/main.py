from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import auth, tools, reviews, admin

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(tools.router)
app.include_router(reviews.router)
app.include_router(admin.router)

@app.get("/")
def root():
    return {"message": "Backend running"}
