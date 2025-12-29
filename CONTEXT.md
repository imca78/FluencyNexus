# Contexto del Proyecto: FluencyNexus

**Descripción General:**
FluencyNexus es una plataforma de aprendizaje de inglés que integra estudio asincrónico (micro-lecciones, lectura de contenido) con práctica en vivo (tutorías). El objetivo es ofrecer una experiencia de "inmersión digital" donde los estudiantes pueden aprender gramática y vocabulario a su propio ritmo y luego aplicarlo inmediatamente en sesiones de conversación con tutores reales.

**Módulos Clave:**
1.  **Dashboard:** Vista general del nivel (A1-C2), progreso y próximas acciones.
2.  **Pre-Class Module:** Micro-lecciones obligatorias antes de reservar una tutoría para asegurar preparación.
3.  **Import Content:** Herramienta para convertir PDFs o artículos web en lecciones interactivas (glosarios, quizzes).
4.  **Tutor Marketplace:** Buscador de tutores con filtros por especialidad y disponibilidad.
5.  **Smart Review:** Sistema de repaso espaciado para errores comunes y vocabulario.

---

## Historias de Usuario

A continuación se detallan las historias de usuario principales con sus criterios de aceptación en formato Gherkin.

### 1. Visualización de Progreso en Dashboard
**Como** Estudiante,
**Quiero** ver mi nivel actual y cuánto me falta para avanzar,
**Para** mantenerme motivado y entender mis objetivos de aprendizaje.

**Criterios de Aceptación (Gherkin):**
```gherkin
Feature: Dashboard Progress

  Scenario: User views current level progress
    Given el estudiante ha iniciado sesión
    And el estudiante tiene un nivel asignado (ej. "B1 Intermedio")
    And el estudiante ha completado el 75% de las actividades del nivel
    When el estudiante navega a la pantalla "Dashboard"
    Then el sistema debe mostrar el gráfico circular de progreso al 75%
    And el sistema debe mostrar el texto "75% hacia el nivel B2"
    And el sistema debe indicar cuántas lecciones faltan para subir de nivel
```

### 2. Desbloqueo de Tutoría (Pre-Class)
**Como** Estudiante,
**Quiero** completar una micro-lección rápida interactiva,
**Para** desbloquear la capacidad de reservar una sesión con un tutor y estar preparado.

**Criterios de Aceptación (Gherkin):**
```gherkin
Feature: Pre-Class Lesson Gate

  Scenario: Tutor booking is locked initially
    Given el estudiante no ha completado la micro-lección "Conceptos Básicos de Conversación"
    When el estudiante accede al "Módulo Pre-Clase"
    Then el botón de "Reservar Tutoría" debe estar deshabilitado
    And debe mostrarse un indicador de "Candado" o estado "Locked"

  Scenario: Unlocking tutor booking
    Given el estudiante está en la micro-lección
    When el estudiante completa todos los pasos (Introducción, Vocabulario, Quiz)
    Then el sistema debe marcar el módulo como "Completado"
    And el botón de "Reservar Tutoría" debe habilitarse automáticamente
    And el usuario debe recibir una notificación de "Tutoría Desbloqueada"
```

### 3. Importación de Contenido Personalizado
**Como** Estudiante Autodidacta,
**Quiero** importar un artículo de la web pegando la URL,
**Para** que la plataforma genere automáticamente un glosario y ejercicios basados en ese texto.

**Criterios de Aceptación (Gherkin):**
```gherkin
Feature: Import Web Content

  Scenario: Import article from valid URL
    Given el estudiante está en la pantalla "Import Content"
    When el estudiante pega una URL válida (ej. "nytimes.com/...") en el campo "Quick Import"
    And hace clic en "Import & Analyze"
    Then el sistema debe validar la URL
    And el sistema debe procesar el contenido del artículo (scrapping)
    And el sistema debe generar una lista de vocabulario clave (Glosario)
    And el sistema debe redirigir al usuario al "Content Reader" con el texto importado
```

### 4. Filtrado de Tutores
**Como** Estudiante,
**Quiero** filtrar los tutores por especialidad (ej. "Negocios", "Preparación exámenes"),
**Para** encontrar un instructor que se adapte a mis necesidades específicas.

**Criterios de Aceptación (Gherkin):**
```gherkin
Feature: Tutor Filtering

  Scenario: Filter tutors by specialty
    Given el estudiante está en el "Tutor Marketplace"
    And existen tutores con etiquetas "Negocios", "Niños", "Gramática"
    When el estudiante selecciona el filtro "Negocios"
    Then la lista de tutores debe actualizarse
    And solo deben mostrarse los tutores que tengan la especialidad "Negocios"
    And si no hay resultados, debe mostrarse un mensaje de "No se encontraron tutores"
```

### 5. Repaso Inteligente (Smart Review)
**Como** Estudiante,
**Quiero** revisar mis errores pasados en un formato de preguntas rápidas,
**Para** corregir mis fallos recurrentes y mejorar mi gramática.

**Criterios de Aceptación (Gherkin):**
```gherkin
Feature: Smart Review System

  Scenario: Reviewing grammatical errors
    Given el estudiante ha cometido errores en lecciones pasadas (ej. "I have went")
    When el estudiante inicia una sesión de "Smart Review"
    Then el sistema debe presentar una tarjeta con la frase incorrecta
    And debe ofrecer opciones múltiples para corregir la frase
    
  Scenario: Correcting an error
    Given se muestra la pregunta "¿Cuál es la forma correcta?" para "I have went"
    When el estudiante selecciona "I went"
    And hace clic en "Check Answer"
    Then el sistema debe marcar la respuesta como correcta
    And el sistema debe incrementar la racha (streak) del estudiante
    And el sistema debe programar ese ítem para un repaso futuro (Spaced Repetition)
```
