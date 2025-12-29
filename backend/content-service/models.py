"""
Content Service - Data Models.
"""

from pydantic import BaseModel, Field
from typing import Optional, List, Literal
from datetime import datetime

# Type aliases
ContentType = Literal['lesson', 'micro-lesson', 'article', 'quiz', 'video']
DifficultyLevel = Literal['beginner', 'intermediate', 'advanced']
ContentStatus = Literal['locked', 'available', 'in-progress', 'completed']
ImportStatus = Literal['processing', 'ready', 'failed']


class LessonStep(BaseModel):
    """
    A step within a lesson.
    
    Attributes:
        id: Unique step identifier.
        title: Step title.
        duration_minutes: Estimated time to complete.
        status: Current step status.
        order: Step order within lesson.
    """
    id: str
    title: str
    duration_minutes: int = Field(ge=0)
    status: ContentStatus = "locked"
    order: int = Field(ge=0)


class Lesson(BaseModel):
    """
    Lesson entity.
    
    Attributes:
        id: Unique lesson identifier.
        title: Lesson title.
        description: Lesson description.
        type: Content type.
        difficulty: Difficulty level.
        thumbnail_url: URL to thumbnail image.
        duration_minutes: Total estimated time.
        unit: Unit/module name.
        steps: List of lesson steps.
        status: Current lesson status.
        progress_percentage: User's progress (0-100).
    """
    id: str
    title: str
    description: str
    type: ContentType = "lesson"
    difficulty: DifficultyLevel = "intermediate"
    thumbnail_url: Optional[str] = None
    duration_minutes: int = Field(ge=0, default=5)
    unit: str = "Unit 1"
    steps: List[LessonStep] = []
    status: ContentStatus = "available"
    progress_percentage: int = Field(ge=0, le=100, default=0)


class GlossaryItem(BaseModel):
    """
    A vocabulary word with definition.
    
    Attributes:
        id: Unique item identifier.
        word: The vocabulary word.
        phonetic: Phonetic pronunciation.
        part_of_speech: Grammatical category.
        translation: Translation to user's language.
        context_sentence: Example sentence.
        audio_url: URL to pronunciation audio.
        saved: Whether user has saved this word.
    """
    id: str
    word: str
    phonetic: Optional[str] = None
    part_of_speech: str = "noun"
    translation: str
    context_sentence: Optional[str] = None
    audio_url: Optional[str] = None
    saved: bool = False


class ImportedContent(BaseModel):
    """
    Content imported from external source.
    
    Attributes:
        id: Unique import identifier.
        title: Content title.
        source: Source URL or filename.
        source_type: Type of source.
        status: Processing status.
        glossary: Generated glossary items.
        created_at: Import timestamp.
        content: Full text content.
        user_id: Owner user ID.
    """
    id: str
    title: str
    source: str
    source_type: Literal['web', 'pdf', 'text'] = "web"
    status: ImportStatus = "processing"
    glossary: List[GlossaryItem] = []
    created_at: datetime = Field(default_factory=datetime.now)
    content: Optional[str] = None
    user_id: Optional[str] = None


class QuizQuestion(BaseModel):
    """
    Quiz question for lessons.
    
    Attributes:
        id: Unique question identifier.
        type: Question type.
        question: The question text.
        options: Multiple choice options.
        correct_answer: The correct answer.
        explanation: Explanation of the answer.
        image_url: Optional question image.
    """
    id: str
    type: Literal['multiple-choice', 'fill-blank', 'grammar-fix'] = "multiple-choice"
    question: str
    options: List[str] = []
    correct_answer: str
    explanation: Optional[str] = None
    image_url: Optional[str] = None


# ============== REQUEST MODELS ==============

class ImportUrlRequest(BaseModel):
    """
    Request to import content from URL.
    
    Attributes:
        url: Web URL to import.
        user_id: User requesting the import.
    """
    url: str
    user_id: str


class ImportResponse(BaseModel):
    """
    Response for import operations.
    
    Attributes:
        success: Whether import was initiated.
        import_id: ID of the import job.
        status: Current processing status.
        message: Status message.
    """
    success: bool = True
    import_id: str
    status: ImportStatus = "processing"
    message: str = "Import started"
