"""
Shared base models and utilities for all microservices.
"""

from pydantic import BaseModel
from typing import Optional, Generic, TypeVar
from datetime import datetime

T = TypeVar('T')


class ApiError(BaseModel):
    """
    Standard error response structure.
    
    Attributes:
        code: Error code identifier.
        message: Human-readable error message.
        details: Optional additional error details.
    """
    code: str
    message: str
    details: Optional[str] = None


class ApiResponse(BaseModel, Generic[T]):
    """
    Standard API response wrapper.
    
    Attributes:
        data: Response payload.
        success: Whether the request was successful.
        error: Error details if unsuccessful.
    """
    data: Optional[T] = None
    success: bool = True
    error: Optional[ApiError] = None


class TimestampMixin(BaseModel):
    """
    Mixin for models with timestamp fields.
    
    Attributes:
        created_at: Creation timestamp.
        updated_at: Last update timestamp.
    """
    created_at: datetime = datetime.now()
    updated_at: datetime = datetime.now()


class ErrorCodes:
    """
    Centralized error codes for consistent error handling.
    """
    # Authentication errors
    AUTH_INVALID_CREDENTIALS = "AUTH_INVALID_CREDENTIALS"
    AUTH_TOKEN_EXPIRED = "AUTH_TOKEN_EXPIRED"
    AUTH_UNAUTHORIZED = "AUTH_UNAUTHORIZED"
    
    # Resource errors
    RESOURCE_NOT_FOUND = "RESOURCE_NOT_FOUND"
    RESOURCE_ALREADY_EXISTS = "RESOURCE_ALREADY_EXISTS"
    
    # Validation errors
    VALIDATION_ERROR = "VALIDATION_ERROR"
    
    # Server errors
    INTERNAL_ERROR = "INTERNAL_ERROR"
    SERVICE_UNAVAILABLE = "SERVICE_UNAVAILABLE"
