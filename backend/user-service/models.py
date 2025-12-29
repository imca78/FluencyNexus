"""
User Service - Data Models.

Defines Pydantic models for user-related entities.
"""

from pydantic import BaseModel, EmailStr, Field
from typing import Optional, Literal
from datetime import datetime

# Type aliases
ProficiencyLevel = Literal['A1', 'A2', 'B1', 'B2', 'C1', 'C2']


class SkillBreakdown(BaseModel):
    """
    User skill scores by category.
    
    Attributes:
        vocabulary: Vocabulary skill percentage (0-100).
        grammar: Grammar skill percentage (0-100).
        listening: Listening skill percentage (0-100).
        speaking: Speaking skill percentage (0-100).
        reading: Reading skill percentage (0-100).
        writing: Writing skill percentage (0-100).
    """
    vocabulary: int = Field(ge=0, le=100, default=0)
    grammar: int = Field(ge=0, le=100, default=0)
    listening: int = Field(ge=0, le=100, default=0)
    speaking: int = Field(ge=0, le=100, default=0)
    reading: int = Field(ge=0, le=100, default=0)
    writing: int = Field(ge=0, le=100, default=0)


class UserPreferences(BaseModel):
    """
    User preference settings.
    
    Attributes:
        dark_mode: Whether dark mode is enabled.
        language: Preferred UI language code.
        notifications: Whether notifications are enabled.
    """
    dark_mode: bool = True
    language: str = "es"
    notifications: bool = True


class UserProfile(BaseModel):
    """
    User profile information.
    
    Attributes:
        id: Unique user identifier.
        email: User email address.
        name: User display name.
        avatar_url: URL to user's avatar image.
        member_since: Date when user joined.
        preferences: User preference settings.
    """
    id: str
    email: EmailStr
    name: str
    avatar_url: Optional[str] = None
    member_since: datetime = Field(default_factory=datetime.now)
    preferences: UserPreferences = Field(default_factory=UserPreferences)


class UserProgress(BaseModel):
    """
    User learning progress data.
    
    Attributes:
        current_level: Current CEFR proficiency level.
        progress_percentage: Progress towards next level (0-100).
        lessons_to_next_level: Number of lessons until level up.
        skills: Breakdown of skills by category.
        streak: Current daily streak count.
        total_study_minutes: Total time spent studying.
    """
    current_level: ProficiencyLevel = "A1"
    progress_percentage: int = Field(ge=0, le=100, default=0)
    lessons_to_next_level: int = Field(ge=0, default=10)
    skills: SkillBreakdown = Field(default_factory=SkillBreakdown)
    streak: int = Field(ge=0, default=0)
    total_study_minutes: int = Field(ge=0, default=0)


class User(BaseModel):
    """
    Complete user entity.
    
    Attributes:
        profile: User profile information.
        progress: User learning progress.
    """
    profile: UserProfile
    progress: UserProgress


# ============== REQUEST MODELS ==============

class LoginRequest(BaseModel):
    """
    Login request payload.
    
    Attributes:
        email: User email address.
        password: User password.
    """
    email: EmailStr
    password: str = Field(min_length=1)


class LoginResponse(BaseModel):
    """
    Login response payload.
    
    Attributes:
        success: Whether login was successful.
        token: JWT authentication token.
        user: User data.
    """
    success: bool = True
    token: str
    user: User


class UpdateProfileRequest(BaseModel):
    """
    Profile update request payload.
    All fields are optional.
    
    Attributes:
        name: New display name.
        avatar_url: New avatar URL.
        preferences: Updated preferences.
    """
    name: Optional[str] = None
    avatar_url: Optional[str] = None
    preferences: Optional[UserPreferences] = None


class UpdateProgressRequest(BaseModel):
    """
    Progress update request payload.
    All fields are optional.
    
    Attributes:
        current_level: New proficiency level.
        progress_percentage: New progress percentage.
        lessons_to_next_level: Updated lessons count.
        skills: Updated skill breakdown.
        streak: Updated streak count.
        total_study_minutes: Updated study time.
    """
    current_level: Optional[ProficiencyLevel] = None
    progress_percentage: Optional[int] = Field(ge=0, le=100, default=None)
    lessons_to_next_level: Optional[int] = Field(ge=0, default=None)
    skills: Optional[SkillBreakdown] = None
    streak: Optional[int] = Field(ge=0, default=None)
    total_study_minutes: Optional[int] = Field(ge=0, default=None)
