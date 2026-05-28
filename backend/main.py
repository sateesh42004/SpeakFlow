from fastapi import FastAPI
from database.database import engine, Base
from api import routes

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="SpeakFlow API", version="1.0")

app.include_router(routes.router)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="12.0.0.1", port=8000)
