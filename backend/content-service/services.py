"""
Content Service - Business Logic Services.
"""

from typing import Optional, List
from datetime import datetime
import secrets

from .models import (
    Lesson, LessonStep, GlossaryItem, ImportedContent,
    ImportResponse, QuizQuestion
)


# ============== MOCK DATABASE ==============

MOCK_LESSONS: dict[str, Lesson] = {
    "lesson-001": Lesson(
        id="lesson-001",
        title="Lección 4: Past Perfect",
        description="Aprende a describir acciones que ocurrieron antes de otra acción.",
        type="micro-lesson",
        difficulty="intermediate",
        thumbnail_url="https://lh3.googleusercontent.com/aida-public/AB6AXuCOeIMT97ujinJcyZ3akvH2HhnscKPpFZD3crUcQME93qdDs7orGWpAGTpXSbvpn9PwlAV-b_5A5mW0JE-_NZJDKRo9JhKXxuM6tb1IYgdLA2gTGLuGkpkCUfVR10yvFC_pOeGkV2pa3TqrlY1dtvkoq3SUU9u4P-g0wlKJUBAze4F_NgokyBIMADjSmuyfAF9KBhR40bSkj77MytaQIvU9hd-gJw5k_wJCrBHLdbBENUHNdCO4C0sq29r4gZ72qk47vgenvj7v9fo",
        duration_minutes=5,
        unit="Unit 4",
        steps=[
            LessonStep(id="step-1", title="Introducción", duration_minutes=1, status="completed", order=1),
            LessonStep(id="step-2", title="Vocabulario Clave", duration_minutes=2, status="in-progress", order=2),
            LessonStep(id="step-3", title="Quiz Rápido", duration_minutes=2, status="locked", order=3),
        ],
        status="in-progress",
        progress_percentage=33
    ),
    "lesson-002": Lesson(
        id="lesson-002",
        title="Conceptos Básicos de Conversación",
        description="Domina el vocabulario esencial antes de reunirte con tu tutor.",
        type="micro-lesson",
        difficulty="intermediate",
        thumbnail_url="https://lh3.googleusercontent.com/aida-public/AB6AXuCnr_ePRxpuVta06LT-dkn3SVORAyXj_TKCkJiIDUEBNbZ3iemtjyzBeBRbeUbjEVZ5r8PId6ONtjqv2o_14Pw0M1YFCEvLHZT-Z1AKDCiX2JWKQ9lO_BQo1OXt07U-ot5o5-FrJjpbC_t4rxm38P003sR9qipDhdtq5QwzNjvAZWmN4wY2EA8WHhxWDjdgp28wnVOc4wupGehJKDVvlPEVxMGGdMQUObHq8gMeC_zkXAt6Um2tuUKpKrUdmxxdEwU--a9kbZj4sRo",
        duration_minutes=5,
        unit="Unit 4",
        steps=[
            LessonStep(id="step-1", title="Introducción", duration_minutes=1, status="completed", order=1),
            LessonStep(id="step-2", title="Vocabulario Clave", duration_minutes=2, status="in-progress", order=2),
            LessonStep(id="step-3", title="Quiz Rápido", duration_minutes=2, status="locked", order=3),
        ],
        status="in-progress",
        progress_percentage=33
    )
}

MOCK_IMPORTS: dict[str, ImportedContent] = {
    "import-001": ImportedContent(
        id="import-001",
        title="The Future of AI Learning",
        source="NY Times",
        source_type="web",
        status="processing",
        glossary=[],
        user_id="user-001"
    )
}

MOCK_USER_GLOSSARY: dict[str, List[GlossaryItem]] = {
    "user-001": []
}

MOCK_QUIZ_QUESTIONS: dict[str, List[QuizQuestion]] = {
    "lesson-001": [
        QuizQuestion(
            id="q1",
            type="grammar-fix",
            question="Select the correct form: 'I ___ to the store yesterday.'",
            options=["went", "have gone", "have went", "go"],
            correct_answer="went",
            explanation="Use simple past for completed actions at a specific time."
        )
    ]
}


class ContentService:
    """
    Service for lesson and glossary operations.
    """
    
    async def get_lessons(
        self,
        unit: Optional[str] = None,
        status: Optional[str] = None,
        limit: int = 10
    ) -> List[Lesson]:
        """
        Get lessons with optional filters.
        
        Args:
            unit: Filter by unit.
            status: Filter by status.
            limit: Maximum results.
            
        Returns:
            List of matching lessons.
        """
        lessons = list(MOCK_LESSONS.values())
        
        if unit:
            lessons = [l for l in lessons if l.unit == unit]
        if status:
            lessons = [l for l in lessons if l.status == status]
        
        return lessons[:limit]
    
    async def get_lesson(self, lesson_id: str) -> Optional[Lesson]:
        """
        Get lesson by ID.
        
        Args:
            lesson_id: Lesson identifier.
            
        Returns:
            Lesson if found, None otherwise.
        """
        return MOCK_LESSONS.get(lesson_id)
    
    async def get_lesson_steps(self, lesson_id: str) -> List[LessonStep]:
        """
        Get steps for a lesson.
        
        Args:
            lesson_id: Lesson identifier.
            
        Returns:
            List of lesson steps.
        """
        lesson = MOCK_LESSONS.get(lesson_id)
        return lesson.steps if lesson else []
    
    async def complete_step(
        self,
        lesson_id: str,
        step_id: str,
        user_id: str
    ) -> dict:
        """
        Mark a lesson step as completed.
        
        Args:
            lesson_id: Lesson identifier.
            step_id: Step identifier.
            user_id: User identifier.
            
        Returns:
            Updated progress info.
        """
        lesson = MOCK_LESSONS.get(lesson_id)
        if not lesson:
            return {"completed": False, "message": "Lesson not found"}
        
        for i, step in enumerate(lesson.steps):
            if step.id == step_id:
                step.status = "completed"
                # Unlock next step
                if i + 1 < len(lesson.steps):
                    lesson.steps[i + 1].status = "in-progress"
                break
        
        # Calculate progress
        completed = sum(1 for s in lesson.steps if s.status == "completed")
        lesson.progress_percentage = int((completed / len(lesson.steps)) * 100)
        
        if lesson.progress_percentage == 100:
            lesson.status = "completed"
        
        return {
            "completed": True,
            "progress_percentage": lesson.progress_percentage,
            "lesson_completed": lesson.status == "completed"
        }
    
    async def get_user_glossary(self, user_id: str) -> List[GlossaryItem]:
        """
        Get user's saved glossary items.
        
        Args:
            user_id: User identifier.
            
        Returns:
            List of saved glossary items.
        """
        return MOCK_USER_GLOSSARY.get(user_id, [])
    
    async def save_to_glossary(self, user_id: str, item: GlossaryItem) -> None:
        """
        Save word to user's glossary.
        
        Args:
            user_id: User identifier.
            item: Glossary item to save.
        """
        if user_id not in MOCK_USER_GLOSSARY:
            MOCK_USER_GLOSSARY[user_id] = []
        
        item.saved = True
        MOCK_USER_GLOSSARY[user_id].append(item)
    
    async def remove_from_glossary(self, user_id: str, item_id: str) -> None:
        """
        Remove word from user's glossary.
        
        Args:
            user_id: User identifier.
            item_id: Item to remove.
        """
        if user_id in MOCK_USER_GLOSSARY:
            MOCK_USER_GLOSSARY[user_id] = [
                i for i in MOCK_USER_GLOSSARY[user_id] if i.id != item_id
            ]
    
    async def get_quiz_questions(self, lesson_id: str) -> List[QuizQuestion]:
        """
        Get quiz questions for a lesson.
        
        Args:
            lesson_id: Lesson identifier.
            
        Returns:
            List of quiz questions.
        """
        return MOCK_QUIZ_QUESTIONS.get(lesson_id, [])


class ImportService:
    """
    Service for content import operations.
    """
    
    async def import_from_url(self, url: str, user_id: str) -> ImportResponse:
        """
        Import content from web URL.
        
        Args:
            url: URL to import.
            user_id: User requesting import.
            
        Returns:
            Import job response.
        """
        import_id = f"import-{secrets.token_hex(8)}"
        
        # Create import record
        imported = ImportedContent(
            id=import_id,
            title="Imported Article",  # Would be extracted from URL
            source=url,
            source_type="web",
            status="processing",
            user_id=user_id
        )
        
        MOCK_IMPORTS[import_id] = imported
        
        # In production, this would trigger async processing
        # For demo, we'll mark as ready immediately
        imported.status = "ready"
        imported.title = "The History of the Internet"
        imported.glossary = [
            GlossaryItem(
                id="g1",
                word="Internet",
                phonetic="/ˈɪn.tə.net/",
                part_of_speech="noun",
                translation="Internet, la red",
                context_sentence="The Internet is the global system of interconnected networks."
            ),
            GlossaryItem(
                id="g2",
                word="Protocol",
                phonetic="/ˈprəʊ.tə.kɒl/",
                part_of_speech="noun",
                translation="Protocolo",
                context_sentence="Uses the Internet protocol suite (TCP/IP)."
            )
        ]
        
        return ImportResponse(
            success=True,
            import_id=import_id,
            status="ready",
            message="Content imported and analyzed successfully"
        )
    
    async def import_from_pdf(
        self,
        content: bytes,
        filename: str,
        user_id: str
    ) -> ImportResponse:
        """
        Import content from PDF file.
        
        Args:
            content: PDF file bytes.
            filename: Original filename.
            user_id: User requesting import.
            
        Returns:
            Import job response.
        """
        import_id = f"import-{secrets.token_hex(8)}"
        
        imported = ImportedContent(
            id=import_id,
            title=filename.replace('.pdf', ''),
            source=filename,
            source_type="pdf",
            status="processing",
            user_id=user_id
        )
        
        MOCK_IMPORTS[import_id] = imported
        
        # Simulate processing
        imported.status = "ready"
        
        return ImportResponse(
            success=True,
            import_id=import_id,
            status="processing",
            message="PDF uploaded and being processed"
        )
    
    async def get_import(self, import_id: str) -> Optional[ImportedContent]:
        """
        Get import job by ID.
        
        Args:
            import_id: Import identifier.
            
        Returns:
            ImportedContent if found, None otherwise.
        """
        return MOCK_IMPORTS.get(import_id)
    
    async def get_user_imports(
        self,
        user_id: str,
        limit: int = 10
    ) -> List[ImportedContent]:
        """
        Get user's imported content.
        
        Args:
            user_id: User identifier.
            limit: Maximum results.
            
        Returns:
            List of user's imports.
        """
        imports = [
            i for i in MOCK_IMPORTS.values() 
            if i.user_id == user_id
        ]
        return imports[:limit]
