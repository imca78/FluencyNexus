"""
User Service - Main Application.

Handles authentication, user profiles, and progress tracking.
"""

from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
import sys
import os

# Add shared module to path
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))

from shared import get_logger, ApiResponse
from .models import (
    User, UserProfile, UserProgress, 
    LoginRequest, LoginResponse, 
    UpdateProfileRequest, UpdateProgressRequest
)
from .services import AuthService, UserService

# Initialize logger
logger = get_logger("user-service")


@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Application lifespan handler.
    Handles startup and shutdown events.
    """
    logger.info("User Service starting up...")
    yield
    logger.info("User Service shutting down...")


# Create FastAPI app
app = FastAPI(
    title="FluencyNexus User Service",
    description="Microservice for user authentication, profiles, and progress tracking.",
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
auth_service = AuthService()
user_service = UserService()


# ============== HEALTH CHECK ==============

@app.get("/health")
async def health_check():
    """
    Health check endpoint.
    
    Returns:
        Health status of the service.
    """
    return {"status": "healthy", "service": "user-service"}


# ============== AUTHENTICATION ==============

@app.post("/auth/login", response_model=LoginResponse)
async def login(request: LoginRequest):
    """
    Authenticate user and return JWT token.
    
    Args:
        request: Login credentials.
        
    Returns:
        JWT token and user data.
        
    Raises:
        HTTPException: If credentials are invalid.
    """
    logger.info(f"Login attempt for: {request.email}")
    
    result = await auth_service.login(request.email, request.password)
    
    if not result:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail={
                "success": False,
                "error": {
                    "code": "AUTH_INVALID_CREDENTIALS",
                    "message": "Invalid email or password"
                }
            }
        )
    
    return result


@app.post("/auth/logout")
async def logout(token: str = Depends(auth_service.get_current_token)):
    """
    Invalidate user session.
    
    Args:
        token: Current auth token.
        
    Returns:
        Success confirmation.
    """
    await auth_service.logout(token)
    return {"success": True, "message": "Logged out successfully"}


@app.get("/auth/me", response_model=ApiResponse[User])
async def get_current_user(user: User = Depends(auth_service.get_current_user)):
    """
    Get currently authenticated user.
    
    Args:
        user: Current user from auth dependency.
        
    Returns:
        Current user data.
    """
    return ApiResponse(data=user, success=True)


# ============== USER PROFILE ==============

@app.get("/users/{user_id}/profile", response_model=ApiResponse[UserProfile])
async def get_user_profile(user_id: str):
    """
    Get user profile by ID.
    
    Args:
        user_id: User identifier.
        
    Returns:
        User profile data.
        
    Raises:
        HTTPException: If user not found.
    """
    profile = await user_service.get_profile(user_id)
    
    if not profile:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail={
                "success": False,
                "error": {
                    "code": "RESOURCE_NOT_FOUND",
                    "message": f"User with ID {user_id} not found"
                }
            }
        )
    
    return ApiResponse(data=profile, success=True)


@app.put("/users/{user_id}/profile", response_model=ApiResponse[UserProfile])
async def update_user_profile(user_id: str, request: UpdateProfileRequest):
    """
    Update user profile.
    
    Args:
        user_id: User identifier.
        request: Profile update data.
        
    Returns:
        Updated profile.
    """
    profile = await user_service.update_profile(user_id, request)
    return ApiResponse(data=profile, success=True)


# ============== USER PROGRESS ==============

@app.get("/users/{user_id}/progress", response_model=ApiResponse[UserProgress])
async def get_user_progress(user_id: str):
    """
    Get user learning progress.
    
    Args:
        user_id: User identifier.
        
    Returns:
        User progress data.
    """
    progress = await user_service.get_progress(user_id)
    
    if not progress:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail={
                "success": False,
                "error": {
                    "code": "RESOURCE_NOT_FOUND",
                    "message": f"Progress for user {user_id} not found"
                }
            }
        )
    
    return ApiResponse(data=progress, success=True)


@app.put("/users/{user_id}/progress", response_model=ApiResponse[UserProgress])
async def update_user_progress(user_id: str, request: UpdateProgressRequest):
    """
    Update user learning progress.
    
    Args:
        user_id: User identifier.
        request: Progress update data.
        
    Returns:
        Updated progress.
    """
    progress = await user_service.update_progress(user_id, request)
    return ApiResponse(data=progress, success=True)


@app.post("/users/{user_id}/progress/streak")
async def update_streak(user_id: str):
    """
    Increment user's daily streak.
    
    Args:
        user_id: User identifier.
        
    Returns:
        Updated streak count.
    """
    new_streak = await user_service.increment_streak(user_id)
    return {"success": True, "streak": new_streak}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
