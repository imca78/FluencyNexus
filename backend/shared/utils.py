"""
Shared utilities and middleware for all microservices.
"""

from fastapi import HTTPException, Request
from fastapi.responses import JSONResponse
from typing import Callable
import logging

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)


def get_logger(name: str) -> logging.Logger:
    """
    Get a configured logger for a service.
    
    Args:
        name: Logger name (typically the service name).
        
    Returns:
        Configured logger instance.
    """
    return logging.getLogger(name)


async def error_handler_middleware(request: Request, call_next: Callable):
    """
    Global error handling middleware.
    Catches unhandled exceptions and returns standardized error responses.
    
    Args:
        request: The incoming request.
        call_next: The next middleware/handler in the chain.
        
    Returns:
        Response from the handler or error response.
    """
    try:
        response = await call_next(request)
        return response
    except HTTPException:
        raise
    except Exception as e:
        logger = get_logger("error_handler")
        logger.error(f"Unhandled exception: {str(e)}", exc_info=True)
        return JSONResponse(
            status_code=500,
            content={
                "success": False,
                "error": {
                    "code": "INTERNAL_ERROR",
                    "message": "An unexpected error occurred",
                    "details": str(e) if __debug__ else None
                }
            }
        )


def create_http_exception(
    status_code: int,
    code: str,
    message: str,
    details: str = None
) -> HTTPException:
    """
    Create a standardized HTTP exception.
    
    Args:
        status_code: HTTP status code.
        code: Error code identifier.
        message: Human-readable error message.
        details: Optional additional details.
        
    Returns:
        HTTPException with standardized error body.
    """
    return HTTPException(
        status_code=status_code,
        detail={
            "success": False,
            "error": {
                "code": code,
                "message": message,
                "details": details
            }
        }
    )
