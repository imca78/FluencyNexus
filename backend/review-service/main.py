"""
Review Service - Main Application.

Handles Smart Review (spaced repetition) and error tracking.
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from typing import List, Optional
from pydantic import BaseModel, Field
from datetime import datetime, timedelta
import secrets
import sys
import os

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))
from shared import get_logger, ApiResponse

logger = get_logger("review-service")


# ============== MODELS ==============

class ReviewCard(BaseModel):
    """A spaced repetition review card."""
    id: str
    user_id: str
    question: str
    question_type: str = "grammar-fix"
    options: List[str]
    correct_answer: str
    explanation: Optional[str] = None
    image_url: Optional[str] = None
    ease_factor: float = Field(default=2.5, ge=1.3)
    interval_days: int = Field(default=1, ge=0)
    repetitions: int = Field(default=0, ge=0)
    next_review: datetime = Field(default_factory=datetime.now)
    last_reviewed: Optional[datetime] = None


class ReviewSession(BaseModel):
    """A Smart Review session."""
    id: str
    user_id: str
    cards: List[ReviewCard]
    current_index: int = 0
    correct_count: int = 0
    incorrect_count: int = 0
    started_at: datetime = Field(default_factory=datetime.now)
    completed_at: Optional[datetime] = None


class AnswerRequest(BaseModel):
    """Request to submit an answer."""
    card_id: str
    selected_answer: str
    time_taken_seconds: int = 0


class AnswerResponse(BaseModel):
    """Response after submitting an answer."""
    correct: bool
    correct_answer: str
    explanation: Optional[str]
    streak_updated: bool = False
    new_streak: int = 0


# ============== MOCK DATA ==============

MOCK_CARDS: dict[str, ReviewCard] = {
    "card-001": ReviewCard(
        id="card-001",
        user_id="user-001",
        question="I ___ to the store yesterday.",
        question_type="grammar-fix",
        options=["went", "have gone", "have went", "go"],
        correct_answer="went",
        explanation="Use simple past for completed actions at a specific time in the past.",
        image_url="https://lh3.googleusercontent.com/aida-public/AB6AXuCJOkQeyTRNt4IH0ip3Gejj8hrVZRhelpO61q2ij8bkSs3S2zV6grKsnbmWttEIpVoPNhV3H-JaySHZA4UHaQzPkX8JZSgTiHhrqrHWK0nYTA4mMuNUYAZEIA7LN10ARXf8QXrlo0w6mbaWxsJBA6KW5O77Q1rhSNfNz863CSJV1rWrf3etggRjwzgD0_ClzAFj8UbdGbayMrN6CC535CndZe0XzxhylwvZCQS2KFPPm6S-EiMTRIUiIYimIIstXg21dPEQND5EX7U"
    ),
    "card-002": ReviewCard(
        id="card-002",
        user_id="user-001",
        question="She ___ her homework before dinner.",
        question_type="grammar-fix",
        options=["had finished", "has finished", "finished", "finishes"],
        correct_answer="had finished",
        explanation="Use past perfect for an action completed before another past action."
    ),
    "card-003": ReviewCard(
        id="card-003",
        user_id="user-001",
        question="The word 'ubiquitous' means:",
        question_type="multiple-choice",
        options=["Rare", "Present everywhere", "Ancient", "Modern"],
        correct_answer="Present everywhere",
        explanation="Ubiquitous means existing or being everywhere at once."
    )
}

MOCK_SESSIONS: dict[str, ReviewSession] = {}
USER_STREAKS: dict[str, int] = {"user-001": 5}


# ============== APPLICATION ==============

@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("Review Service starting up...")
    yield
    logger.info("Review Service shutting down...")


app = FastAPI(
    title="FluencyNexus Review Service",
    description="Microservice for Smart Review (spaced repetition) system.",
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


def calculate_next_review(card: ReviewCard, correct: bool) -> ReviewCard:
    """
    Calculate next review date using SM-2 algorithm.
    
    Args:
        card: The review card.
        correct: Whether the answer was correct.
        
    Returns:
        Updated card with new interval.
    """
    if correct:
        if card.repetitions == 0:
            card.interval_days = 1
        elif card.repetitions == 1:
            card.interval_days = 6
        else:
            card.interval_days = int(card.interval_days * card.ease_factor)
        
        card.repetitions += 1
        card.ease_factor = max(1.3, card.ease_factor + 0.1)
    else:
        card.repetitions = 0
        card.interval_days = 1
        card.ease_factor = max(1.3, card.ease_factor - 0.2)
    
    card.next_review = datetime.now() + timedelta(days=card.interval_days)
    card.last_reviewed = datetime.now()
    
    return card


@app.get("/health")
async def health_check():
    """Health check endpoint."""
    return {"status": "healthy", "service": "review-service"}


@app.get("/review/{user_id}/cards", response_model=ApiResponse[List[ReviewCard]])
async def get_due_cards(user_id: str, limit: int = 10):
    """
    Get cards due for review.
    
    Args:
        user_id: User identifier.
        limit: Maximum cards to return.
        
    Returns:
        List of cards due for review.
    """
    now = datetime.now()
    due_cards = [
        c for c in MOCK_CARDS.values()
        if c.user_id == user_id and c.next_review <= now
    ]
    return ApiResponse(data=due_cards[:limit], success=True)


@app.post("/review/{user_id}/session", response_model=ApiResponse[ReviewSession])
async def start_review_session(user_id: str, card_count: int = 10):
    """
    Start a new review session.
    
    Args:
        user_id: User identifier.
        card_count: Number of cards for session.
        
    Returns:
        New review session.
    """
    session_id = f"session-{secrets.token_hex(8)}"
    
    # Get due cards
    now = datetime.now()
    due_cards = [
        c for c in MOCK_CARDS.values()
        if c.user_id == user_id and c.next_review <= now
    ][:card_count]
    
    session = ReviewSession(
        id=session_id,
        user_id=user_id,
        cards=due_cards
    )
    
    MOCK_SESSIONS[session_id] = session
    return ApiResponse(data=session, success=True)


@app.post("/review/answer", response_model=AnswerResponse)
async def submit_answer(request: AnswerRequest):
    """
    Submit an answer for a review card.
    
    Args:
        request: Answer submission.
        
    Returns:
        Result of the answer.
    """
    card = MOCK_CARDS.get(request.card_id)
    if not card:
        raise HTTPException(status_code=404, detail="Card not found")
    
    correct = request.selected_answer == card.correct_answer
    
    # Update card using spaced repetition
    calculate_next_review(card, correct)
    
    # Update streak if correct
    streak_updated = False
    new_streak = USER_STREAKS.get(card.user_id, 0)
    
    if correct:
        new_streak += 1
        USER_STREAKS[card.user_id] = new_streak
        streak_updated = True
    
    return AnswerResponse(
        correct=correct,
        correct_answer=card.correct_answer,
        explanation=card.explanation,
        streak_updated=streak_updated,
        new_streak=new_streak
    )


@app.get("/review/{user_id}/stats")
async def get_review_stats(user_id: str):
    """
    Get user's review statistics.
    
    Args:
        user_id: User identifier.
        
    Returns:
        Review statistics.
    """
    user_cards = [c for c in MOCK_CARDS.values() if c.user_id == user_id]
    
    return {
        "success": True,
        "total_cards": len(user_cards),
        "mastered": len([c for c in user_cards if c.repetitions >= 5]),
        "learning": len([c for c in user_cards if 0 < c.repetitions < 5]),
        "new": len([c for c in user_cards if c.repetitions == 0]),
        "streak": USER_STREAKS.get(user_id, 0),
        "due_today": len([c for c in user_cards if c.next_review <= datetime.now()])
    }


@app.post("/review/{user_id}/cards")
async def add_review_card(user_id: str, card: ReviewCard):
    """
    Add a new card from an error.
    
    Args:
        user_id: User identifier.
        card: Card to add.
        
    Returns:
        Success confirmation.
    """
    card.id = f"card-{secrets.token_hex(8)}"
    card.user_id = user_id
    MOCK_CARDS[card.id] = card
    return {"success": True, "card_id": card.id}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8004)
