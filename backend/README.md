# Backend Microservices

Este directorio contiene los microservicios del backend de FluencyNexus.

## Estructura

```
backend/
├── user-service/       # Autenticación, perfiles, progreso
├── content-service/    # Lecciones, importador, glosarios
├── tutor-service/      # Marketplace, reservas
├── review-service/     # Smart Review, Spaced Repetition
└── shared/             # Código compartido (modelos base, utilidades)
```

## Requisitos

- Python 3.11+
- pip o poetry

## Instalación

```bash
# Crear entorno virtual
python -m venv venv

# Activar entorno (Windows)
.\venv\Scripts\activate

# Instalar dependencias de cada servicio
cd user-service && pip install -r requirements.txt
```

## Ejecución

Cada servicio corre en su propio puerto:
- user-service: `http://localhost:8001`
- content-service: `http://localhost:8002`
- tutor-service: `http://localhost:8003`
- review-service: `http://localhost:8004`

```bash
# Ejecutar un servicio
cd user-service
uvicorn main:app --reload --port 8001
```
