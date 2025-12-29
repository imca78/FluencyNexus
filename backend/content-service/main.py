"""
Content Service - Main Application.

Handles lessons, content import, and glossary management.
"""

from fastapi import FastAPI, HTTPException, status, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from typing import List, Optional
import sys
import os

# Add shared module to path
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))

from shared import get_logger, ApiResponse
from .models import (
    Lesson, LessonStep, GlossaryItem, ImportedContent,
    ImportUrlRequest, ImportResponse, QuizQuestion
)
from .services import ContentService, ImportService

# Initialize logger
logger = get_logger("content-service")


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan handler."""
    logger.info("Content Service starting up...")
    yield
    logger.info("Content Service shutting down...")


# Create FastAPI app
app = FastAPI(
    title="FluencyNexus Content Service",
    description="Microservice for lessons, content import, and glossary management.",
    version="1.0.0",
    lifespan=lifespan
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize services
content_service = ContentService()
import_service = ImportService()


# ============== HEALTH CHECK ==============

@app.get("/health")
async def health_check():
    """Health check endpoint."""
    return {"status": "healthy", "service": "content-service"}


# ============== LESSONS ==============

@app.get("/lessons", response_model=ApiResponse[List[Lesson]])
async def get_lessons(
    unit: Optional[str] = None,
    status: Optional[str] = None,
    limit: int = 10
):
    """
    Get available lessons with optional filters.
    
    Args:
        unit: Filter by unit name.
        status: Filter by status (available, completed, locked).
        limit: Maximum number of results.
        
    Returns:
        List of lessons.
    """
    lessons = await content_service.get_lessons(unit=unit, status=status, limit=limit)
    return ApiResponse(data=lessons, success=True)


@app.get("/lessons/{lesson_id}", response_model=ApiResponse[Lesson])
async def get_lesson(lesson_id: str):
    """
    Get lesson by ID.
    
    Args:
        lesson_id: Lesson identifier.
        
    Returns:
        Lesson data.
        
    Raises:
        HTTPException: If lesson not found.
    """
    lesson = await content_service.get_lesson(lesson_id)
    
    if not lesson:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail={
                "success": False,
                "error": {
                    "code": "RESOURCE_NOT_FOUND",
                    "message": f"Lesson with ID {lesson_id} not found"
                }
            }
        )
    
    return ApiResponse(data=lesson, success=True)


@app.get("/lessons/{lesson_id}/steps", response_model=ApiResponse[List[LessonStep]])
async def get_lesson_steps(lesson_id: str):
    """
    Get steps for a lesson.
    
    Args:
        lesson_id: Lesson identifier.
        
    Returns:
        List of lesson steps.
    """
    steps = await content_service.get_lesson_steps(lesson_id)
    return ApiResponse(data=steps, success=True)


@app.post("/lessons/{lesson_id}/steps/{step_id}/complete")
async def complete_step(lesson_id: str, step_id: str, user_id: str):
    """
    Mark a lesson step as completed.
    
    Args:
        lesson_id: Lesson identifier.
        step_id: Step identifier.
        user_id: User identifier.
        
    Returns:
        Updated progress info.
    """
    result = await content_service.complete_step(lesson_id, step_id, user_id)
    return {"success": True, **result}


# ============== CONTENT IMPORT ==============

@app.post("/import/url", response_model=ImportResponse)
async def import_from_url(request: ImportUrlRequest):
    """
    Import content from a web URL.
    
    Args:
        request: URL to import from.
        
    Returns:
        Import job status.
    """
    logger.info(f"Importing content from URL: {request.url}")
    result = await import_service.import_from_url(request.url, request.user_id)
    return result


@app.post("/import/pdf", response_model=ImportResponse)
async def import_pdf(file: UploadFile = File(...), user_id: str = ""):
    """
    Import content from uploaded PDF.
    
    Args:
        file: PDF file upload.
        user_id: User identifier.
        
    Returns:
        Import job status.
    """
    logger.info(f"Importing PDF: {file.filename}")
    
    if not file.filename.endswith('.pdf'):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail={
                "success": False,
                "error": {
                    "code": "VALIDATION_ERROR",
                    "message": "Only PDF files are accepted"
                }
            }
        )
    
    content = await file.read()
    result = await import_service.import_from_pdf(content, file.filename, user_id)
    return result


@app.get("/import/{import_id}", response_model=ApiResponse[ImportedContent])
async def get_import_status(import_id: str):
    """
    Get status of an import job.
    
    Args:
        import_id: Import job identifier.
        
    Returns:
        Import job details.
    """
    imported = await import_service.get_import(import_id)
    
    if not imported:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail={
                "success": False,
                "error": {
                    "code": "RESOURCE_NOT_FOUND",
                    "message": f"Import job {import_id} not found"
                }
            }
        )
    
    return ApiResponse(data=imported, success=True)


@app.get("/import/user/{user_id}", response_model=ApiResponse[List[ImportedContent]])
async def get_user_imports(user_id: str, limit: int = 10):
    """
    Get user's imported content.
    
    Args:
        user_id: User identifier.
        limit: Maximum results.
        
    Returns:
        List of imported content.
    """
    imports = await import_service.get_user_imports(user_id, limit)
    return ApiResponse(data=imports, success=True)


# ============== GLOSSARY ==============

@app.get("/glossary/{user_id}", response_model=ApiResponse[List[GlossaryItem]])
async def get_user_glossary(user_id: str):
    """
    Get user's saved glossary items.
    
    Args:
        user_id: User identifier.
        
    Returns:
        List of glossary items.
    """
    glossary = await content_service.get_user_glossary(user_id)
    return ApiResponse(data=glossary, success=True)


@app.post("/glossary/{user_id}/save")
async def save_to_glossary(user_id: str, item: GlossaryItem):
    """
    Save a word to user's glossary.
    
    Args:
        user_id: User identifier.
        item: Glossary item to save.
        
    Returns:
        Success confirmation.
    """
    await content_service.save_to_glossary(user_id, item)
    return {"success": True, "message": "Word saved to glossary"}


@app.delete("/glossary/{user_id}/{item_id}")
async def remove_from_glossary(user_id: str, item_id: str):
    """
    Remove a word from user's glossary.
    
    Args:
        user_id: User identifier.
        item_id: Glossary item identifier.
        
    Returns:
        Success confirmation.
    """
    await content_service.remove_from_glossary(user_id, item_id)
    return {"success": True, "message": "Word removed from glossary"}


# ============== QUIZ ==============

@app.get("/lessons/{lesson_id}/quiz", response_model=ApiResponse[List[QuizQuestion]])
async def get_lesson_quiz(lesson_id: str):
    """
    Get quiz questions for a lesson.
    
    Args:
        lesson_id: Lesson identifier.
        
    Returns:
        List of quiz questions.
    """
    questions = await content_service.get_quiz_questions(lesson_id)
    return ApiResponse(data=questions, success=True)


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8002)
