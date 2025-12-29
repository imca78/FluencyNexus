"""
User Service - Business Logic Services.

Contains AuthService and UserService with simulated data storage.
"""

from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from typing import Optional
from datetime import datetime
import secrets

from .models import (
    User, UserProfile, UserProgress, SkillBreakdown, UserPreferences,
    LoginResponse, UpdateProfileRequest, UpdateProgressRequest
)

# Security
security = HTTPBearer(auto_error=False)


# ============== MOCK DATABASE ==============

# Simulated user storage (in production, this would be MongoDB)
MOCK_USERS_DB: dict[str, User] = {
    "user-001": User(
        profile=UserProfile(
            id="user-001",
            email="alex.rivera@email.com",
            name="Alex Rivera",
            avatar_url="https://lh3.googleusercontent.com/aida-public/AB6AXuCX58VZr8bLW8NVw2GduTFVBRYOkKtqBXIKRo8n6YGDp5CE-5dVlSxdiRStHeW4LUi7vxlFUoB1imv-Mi9Zx78VKJcbeu0YYZJKx8SvdJhmi487OvqjnrLp-_WaAxWg4xS0O_BukuYkrdmVdx-S45XRzW2deBmSvK5bEWYB0Hgc9SHawykBcffiJ2eTaSh3DeXjt8U5TVnKFVWFmbf2JvfExiEisBEtQHVwCQiRoQrOoMN73JAuzV1GRm3qaF_17oZLSwf67FMk-S4",
            member_since=datetime(2023, 6, 15),
            preferences=UserPreferences(dark_mode=True, language="es", notifications=True)
        ),
        progress=UserProgress(
            current_level="B1",
            progress_percentage=75,
            lessons_to_next_level=3,
            skills=SkillBreakdown(
                vocabulary=80,
                grammar=65,
                listening=70,
                speaking=55,
                reading=85,
                writing=60
            ),
            streak=12,
            total_study_minutes=1250
        )
    )
}

# Token storage (maps token -> user_id)
ACTIVE_TOKENS: dict[str, str] = {}


class AuthService:
    """
    Authentication service handling login, logout, and token validation.
    """
    
    async def login(self, email: str, password: str) -> Optional[LoginResponse]:
        """
        Authenticate user with email and password.
        
        Args:
            email: User email address.
            password: User password.
            
        Returns:
            LoginResponse with token and user data, or None if invalid.
        """
        # Simulated auth - accept any non-empty credentials
        if not email or not password:
            return None
        
        # Find or create user
        user_id = "user-001"  # In production, lookup by email
        
        if user_id not in MOCK_USERS_DB:
            # Create new user for demo
            MOCK_USERS_DB[user_id] = User(
                profile=UserProfile(
                    id=user_id,
                    email=email,
                    name=email.split("@")[0].title(),
                    member_since=datetime.now()
                ),
                progress=UserProgress()
            )
        
        user = MOCK_USERS_DB[user_id]
        
        # Update email if different
        if user.profile.email != email:
            user.profile.email = email
        
        # Generate token
        token = f"mock-jwt-{secrets.token_hex(16)}"
        ACTIVE_TOKENS[token] = user_id
        
        return LoginResponse(
            success=True,
            token=token,
            user=user
        )
    
    async def logout(self, token: str) -> bool:
        """
        Invalidate user session.
        
        Args:
            token: Authentication token.
            
        Returns:
            True if logout successful.
        """
        if token in ACTIVE_TOKENS:
            del ACTIVE_TOKENS[token]
        return True
    
    async def validate_token(self, token: str) -> Optional[str]:
        """
        Validate token and return user ID.
        
        Args:
            token: Authentication token.
            
        Returns:
            User ID if valid, None otherwise.
        """
        return ACTIVE_TOKENS.get(token)
    
    async def get_current_token(
        self, 
        credentials: HTTPAuthorizationCredentials = Depends(security)
    ) -> str:
        """
        Extract and validate token from request.
        
        Args:
            credentials: HTTP Bearer credentials.
            
        Returns:
            Valid token string.
            
        Raises:
            HTTPException: If token is missing or invalid.
        """
        if not credentials:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Missing authentication token"
            )
        return credentials.credentials
    
    async def get_current_user(
        self,
        credentials: HTTPAuthorizationCredentials = Depends(security)
    ) -> User:
        """
        Get current authenticated user from token.
        
        Args:
            credentials: HTTP Bearer credentials.
            
        Returns:
            Current user.
            
        Raises:
            HTTPException: If not authenticated.
        """
        if not credentials:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Not authenticated"
            )
        
        user_id = await self.validate_token(credentials.credentials)
        
        if not user_id or user_id not in MOCK_USERS_DB:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid or expired token"
            )
        
        return MOCK_USERS_DB[user_id]


class UserService:
    """
    User service handling profile and progress operations.
    """
    
    async def get_profile(self, user_id: str) -> Optional[UserProfile]:
        """
        Get user profile by ID.
        
        Args:
            user_id: User identifier.
            
        Returns:
            UserProfile if found, None otherwise.
        """
        user = MOCK_USERS_DB.get(user_id)
        return user.profile if user else None
    
    async def update_profile(
        self, 
        user_id: str, 
        update: UpdateProfileRequest
    ) -> Optional[UserProfile]:
        """
        Update user profile.
        
        Args:
            user_id: User identifier.
            update: Fields to update.
            
        Returns:
            Updated UserProfile.
        """
        user = MOCK_USERS_DB.get(user_id)
        if not user:
            return None
        
        if update.name is not None:
            user.profile.name = update.name
        if update.avatar_url is not None:
            user.profile.avatar_url = update.avatar_url
        if update.preferences is not None:
            user.profile.preferences = update.preferences
        
        return user.profile
    
    async def get_progress(self, user_id: str) -> Optional[UserProgress]:
        """
        Get user learning progress.
        
        Args:
            user_id: User identifier.
            
        Returns:
            UserProgress if found, None otherwise.
        """
        user = MOCK_USERS_DB.get(user_id)
        return user.progress if user else None
    
    async def update_progress(
        self, 
        user_id: str, 
        update: UpdateProgressRequest
    ) -> Optional[UserProgress]:
        """
        Update user learning progress.
        
        Args:
            user_id: User identifier.
            update: Fields to update.
            
        Returns:
            Updated UserProgress.
        """
        user = MOCK_USERS_DB.get(user_id)
        if not user:
            return None
        
        if update.current_level is not None:
            user.progress.current_level = update.current_level
        if update.progress_percentage is not None:
            user.progress.progress_percentage = update.progress_percentage
        if update.lessons_to_next_level is not None:
            user.progress.lessons_to_next_level = update.lessons_to_next_level
        if update.skills is not None:
            user.progress.skills = update.skills
        if update.streak is not None:
            user.progress.streak = update.streak
        if update.total_study_minutes is not None:
            user.progress.total_study_minutes = update.total_study_minutes
        
        return user.progress
    
    async def increment_streak(self, user_id: str) -> int:
        """
        Increment user's daily streak.
        
        Args:
            user_id: User identifier.
            
        Returns:
            New streak count.
        """
        user = MOCK_USERS_DB.get(user_id)
        if user:
            user.progress.streak += 1
            return user.progress.streak
        return 0
