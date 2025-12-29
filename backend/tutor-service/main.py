"""
Tutor Service - Main Application.

Handles tutor marketplace and booking functionality.
"""

from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from typing import List, Optional
from pydantic import BaseModel
from datetime import datetime
import secrets
import sys
import os

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))
from shared import get_logger, ApiResponse

logger = get_logger("tutor-service")


# ============== MODELS ==============

class Tutor(BaseModel):
    """Tutor profile entity."""
    id: str
    name: str
    avatar_url: str
    country: str
    country_flag: str
    languages: List[str]
    specialties: List[str]
    bio: str
    hourly_rate: float
    currency: str = "USD"
    rating: float
    total_reviews: int
    total_lessons: int
    is_online: bool
    next_available: Optional[str] = None


class Booking(BaseModel):
    """Tutor booking entity."""
    id: str
    tutor_id: str
    user_id: str
    date: str
    start_time: str
    end_time: str
    topic: str
    status: str = "upcoming"
    meeting_url: Optional[str] = None


class BookingRequest(BaseModel):
    """Request to book a tutor session."""
    tutor_id: str
    user_id: str
    date: str
    start_time: str
    topic: str


# ============== MOCK DATA ==============

MOCK_TUTORS: dict[str, Tutor] = {
    "tutor-001": Tutor(
        id="tutor-001",
        name="Sarah Jenkins",
        avatar_url="https://lh3.googleusercontent.com/aida-public/AB6AXuBiOLTDtKnt9smSMN3cS5EdAkrfrTY5iX8WjO9GlsqLMdv_IEb_fjyLlbJtCrvcgdqeVqt4NwfVRHzy-Y9rb1jyJVBTNVBhPVaoG09O53TOilWo_vljHg1lCigJ_t7DnuZbvGyUtAteQSc7RcelZpK7bdNoJC9oulM1-5oaa8l-86C5-Es8o15Y_EBm3sBpHTbYoUgR70JtZwQfmnYU-31-sgwXwMZr44YpFeI3IFGd8o5FfM4DHsvlCT975OT_ePmDGdHrw1i6X4o",
        country="UK",
        country_flag="🇬🇧",
        languages=["English", "Spanish"],
        specialties=["business", "exam-prep"],
        bio="Abogada certificada, especialista en contratos.",
        hourly_rate=25.0,
        rating=4.9,
        total_reviews=127,
        total_lessons=450,
        is_online=True,
        next_available="Hoy 4:00 PM"
    ),
    "tutor-002": Tutor(
        id="tutor-002",
        name="Michael Chen",
        avatar_url="https://lh3.googleusercontent.com/aida-public/AB6AXuCtkWiIbmHqmLbXOQH11peUcHd6i2RmZC498VJcnxxg255z_ArcHSkBCwprxE2oHcwdpN46Rkr36jYfwlQusI0Fim0dJYnyhMDVZpJO70OK0dF2VkDCpy-hw-LCrmDQTJK0t-SU0yawsOR56hwHoMmdUhBVqAr8v_yUCg3UY7fDsXCAJb19AoMkEesGZCaDG_qgayot-QOt9trbUT0ouuxHpr78cC7pw9Kecspt_x91BIzmV-DjChayVPWwyX31qRbQ53SfUZOQxfo",
        country="USA",
        country_flag="🇺🇸",
        languages=["English", "Mandarin"],
        specialties=["conversation", "pronunciation"],
        bio="Profesor nativo con 10 años de experiencia.",
        hourly_rate=20.0,
        rating=4.8,
        total_reviews=89,
        total_lessons=320,
        is_online=False,
        next_available="Mañana 10:00 AM"
    )
}

MOCK_BOOKINGS: dict[str, Booking] = {}


# ============== APPLICATION ==============

@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("Tutor Service starting up...")
    yield
    logger.info("Tutor Service shutting down...")


app = FastAPI(
    title="FluencyNexus Tutor Service",
    description="Microservice for tutor marketplace and bookings.",
    version="1.0.0",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
async def health_check():
    """Health check endpoint."""
    return {"status": "healthy", "service": "tutor-service"}


@app.get("/tutors", response_model=ApiResponse[List[Tutor]])
async def get_tutors(
    specialty: Optional[str] = None,
    min_rating: Optional[float] = None,
    max_price: Optional[float] = None,
    is_online: Optional[bool] = None
):
    """
    Get list of tutors with optional filters.
    
    Args:
        specialty: Filter by specialty.
        min_rating: Minimum rating filter.
        max_price: Maximum hourly rate.
        is_online: Filter by online status.
        
    Returns:
        List of matching tutors.
    """
    tutors = list(MOCK_TUTORS.values())
    
    if specialty:
        tutors = [t for t in tutors if specialty in t.specialties]
    if min_rating:
        tutors = [t for t in tutors if t.rating >= min_rating]
    if max_price:
        tutors = [t for t in tutors if t.hourly_rate <= max_price]
    if is_online is not None:
        tutors = [t for t in tutors if t.is_online == is_online]
    
    return ApiResponse(data=tutors, success=True)


@app.get("/tutors/{tutor_id}", response_model=ApiResponse[Tutor])
async def get_tutor(tutor_id: str):
    """Get a specific tutor by ID."""
    tutor = MOCK_TUTORS.get(tutor_id)
    if not tutor:
        raise HTTPException(status_code=404, detail="Tutor not found")
    return ApiResponse(data=tutor, success=True)


@app.post("/bookings", response_model=ApiResponse[Booking])
async def create_booking(request: BookingRequest):
    """
    Create a new tutor booking.
    
    Args:
        request: Booking details.
        
    Returns:
        Created booking.
    """
    booking_id = f"booking-{secrets.token_hex(8)}"
    
    booking = Booking(
        id=booking_id,
        tutor_id=request.tutor_id,
        user_id=request.user_id,
        date=request.date,
        start_time=request.start_time,
        end_time=f"{int(request.start_time.split(':')[0]) + 1}:00",
        topic=request.topic,
        status="upcoming",
        meeting_url=f"https://meet.fluencynexus.com/{booking_id}"
    )
    
    MOCK_BOOKINGS[booking_id] = booking
    return ApiResponse(data=booking, success=True)


@app.get("/bookings/user/{user_id}", response_model=ApiResponse[List[Booking]])
async def get_user_bookings(user_id: str):
    """Get all bookings for a user."""
    bookings = [b for b in MOCK_BOOKINGS.values() if b.user_id == user_id]
    return ApiResponse(data=bookings, success=True)


@app.delete("/bookings/{booking_id}")
async def cancel_booking(booking_id: str):
    """Cancel a booking."""
    if booking_id in MOCK_BOOKINGS:
        MOCK_BOOKINGS[booking_id].status = "cancelled"
    return {"success": True, "message": "Booking cancelled"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8003)
