# FluencyNexus

Plataforma de aprendizaje de inglés que integra estudio asincrónico con práctica en vivo.

## 🏗️ Arquitectura

```
stitch_m_dulo_pre_clase/
├── frontend/                 # React + TypeScript + Vite
│   ├── src/
│   │   ├── components/       # Componentes reutilizables
│   │   ├── context/          # React Context (Auth)
│   │   ├── pages/            # Páginas de la aplicación
│   │   ├── services/         # Clientes API
│   │   └── types/            # Definiciones TypeScript
│   └── ...
├── backend/                  # Microservicios FastAPI
│   ├── user-service/         # Auth, perfiles, progreso (puerto 8001)
│   ├── content-service/      # Lecciones, importador (puerto 8002)
│   ├── tutor-service/        # Marketplace tutores (puerto 8003)
│   ├── review-service/       # Smart Review (puerto 8004)
│   └── shared/               # Código compartido
├── agents.md                 # Reglas de desarrollo para IA
├── CONTEXT.md               # Contexto e historias de usuario
└── README.md                # Este archivo
```

## 🚀 Inicio Rápido

### Frontend

```bash
cd frontend

# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev
```

Abre http://localhost:5173

### Backend

```bash
# Crear entorno virtual
python -m venv venv

# Activar (Windows)
.\venv\Scripts\activate

# Instalar dependencias de un servicio
cd backend/user-service
pip install -r requirements.txt

# Ejecutar servicio
uvicorn main:app --reload --port 8001
```

## 📱 Funcionalidades

### 1. Dashboard
- Visualización de nivel (A1-C2) y progreso
- Desglose de habilidades (vocabulario, gramática, etc.)
- Siguientes pasos y lecciones recomendadas

### 2. Pre-Class Module
- Micro-lecciones obligatorias antes de tutorías
- Sistema de desbloqueo gamificado
- Seguimiento de pasos completados

### 3. Import Content
- Importación de PDFs y artículos web
- Generación automática de glosarios
- Creación de quizzes interactivos

### 4. Tutor Marketplace
- Búsqueda y filtrado de tutores
- Perfiles con ratings y especialidades
- Sistema de reservas

### 5. Smart Review
- Algoritmo SM-2 de repetición espaciada
- Corrección de errores de gramática
- Racha diaria (streak)

## 🛠️ Stack Tecnológico

| Capa | Tecnología |
|------|------------|
| Frontend | React 18, TypeScript, Vite, TailwindCSS |
| Backend | Python 3.11+, FastAPI, Pydantic |
| Arquitectura | Microservicios |
| Auth | JWT (simulado) |

## 📋 Reglas de Desarrollo

Ver [`agents.md`](./agents.md) para:
- Documentación JSDoc obligatoria
- Convenciones de nombres (camelCase/snake_case)
- Manejo de errores centralizado
- Arquitectura de microservicios

## 📖 Historias de Usuario

Ver [`CONTEXT.md`](./CONTEXT.md) para:
- Contexto completo del proyecto
- Historias de usuario detalladas
- Criterios de aceptación en formato Gherkin

## 🔌 API Endpoints

### User Service (8001)
- `POST /auth/login` - Autenticación
- `GET /auth/me` - Usuario actual
- `GET /users/{id}/progress` - Progreso del usuario

### Content Service (8002)
- `GET /lessons` - Lista de lecciones
- `POST /import/url` - Importar desde URL
- `GET /glossary/{user_id}` - Glosario del usuario

### Tutor Service (8003)
- `GET /tutors` - Lista de tutores
- `POST /bookings` - Crear reserva

### Review Service (8004)
- `GET /review/{user_id}/cards` - Tarjetas pendientes
- `POST /review/answer` - Enviar respuesta

## 📄 Licencia

Proyecto educativo - FluencyNexus © 2024

## 🚀 Guardar en GitHub

Para guardar este proyecto en tu cuenta de GitHub, sigue estos pasos desde tu terminal (asegúrate de tener `git` instalado):

1. **Inicializar el repositorio:**
   ```bash
   git init
   ```
2. **Añadir archivos:**
   ```bash
   git add .
   ```
3. **Primer commit:**
   ```bash
   git commit -m "Initial commit: FluencyNexus Project Structure"
   ```
4. **Subir a GitHub:**
   Crea un repositorio nuevo en GitHub y luego ejecuta:
   ```bash
   git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
   git branch -M main
   git push -u origin main
   ```
