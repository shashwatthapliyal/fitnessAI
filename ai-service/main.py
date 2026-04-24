from fastapi import FastAPI
from app.core.config import settings
from app.routes import workout, diet, recommendation

app = FastAPI(title="AI Fitness Trainer Service", version="1.0.0")

# Include routers
app.include_router(workout.router, prefix="/api/workout", tags=["workout"])
app.include_router(diet.router, prefix="/api/diet", tags=["diet"])
app.include_router(recommendation.router, prefix="/api/recommendation", tags=["recommendation"])

@app.get("/health")
async def health_check():
    return {"status": "OK", "message": "AI Service is running"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)