# Manual de Estilo y Reglas de Desarrollo

Este documento define los estándares y reglas que deben seguir los agentes de IA y desarrolladores al trabajar en el proyecto **FluencyNexus**.

## 1. Documentación (JSDoc)
Todo el código debe estar exhaustivamente documentado utilizando el estándar **JSDoc**.
*   Todas las funciones, clases y métodos deben tener un bloque de comentarios JSDoc.
*   Se deben especificar tipos de parámetros (`@param`), valores de retorno (`@returns`) y excepciones (`@throws`).
*   Incluir descripciones breves pero claras del propósito del componente o función.

**Ejemplo:**
```javascript
/**
 * Calcula el progreso del estudiante basado en las lecciones completadas.
 * 
 * @param {string} studentId - El ID único del estudiante.
 * @param {Array<Object>} lessons - Lista de lecciones completadas.
 * @returns {number} El porcentaje de progreso (0-100).
 * @throws {Error} Si el studentId no es válido.
 */
function calculateProgress(studentId, lessons) {
  // ...
}
```

## 2. Arquitectura de Microservicios
El sistema sigue una arquitectura de microservicios para asegurar escalabilidad y desacoplamiento.
*   **Independencia:** Cada servicio debe ser autónomo y poseer su propia base de datos si es necesario.
*   **Comunicación:** La comunicación entre servicios debe realizarse a través de APIs RESTful bien definidas o colas de mensajes (ej. RabbitMQ, Kafka) para procesos asíncronos.
*   **Contenerización:** Cada microservicio debe estar preparado para desplegarse en contenedores (Docker).

## 3. Convenciones de Nombres
Se utilizarán las siguientes convenciones de nomenclatura de manera estricta:

*   **Variables y Funciones (JavaScript/TypeScript):** `camelCase`
    *   Ejemplo: `userProfile`, `calculateTotal()`, `isValid`.
*   **Archivos y Carpetas:** `kebab-case` (recomendado) o `snake_case` (si es convención de lenguaje específico como Python), pero consistencia es clave. Para este proyecto web (JS/React), usar `kebab-case` para archivos y carpetas, y `PascalCase` para Componentes React.
    *   Ejemplo JS: `auth-service.js`, `user-controller.js`
    *   Ejemplo React: `UserProfile.jsx`, `LessonCard.jsx`
*   **Variables de Entorno / Constantes Globales:** `UPPER_SNAKE_CASE`
    *   Ejemplo: `API_BASE_URL`, `MAX_RETRY_ATTEMPTS`.
*   **Bases de Datos (SQL):** `snake_case` para tablas y columnas.
    *   Ejemplo: `user_accounts`, `created_at`.

## 4. Manejo de Errores Centralizado
El manejo de errores debe ser robusto y consistente en toda la aplicación.
*   **Middleware:** Utilizar middleware de manejo de errores en el backend (ej. Express error handler) para capturar excepciones no controladas.
*   **Respuestas Estandarizadas:** Las APIs deben retornar errores en un formato JSON consistente.
    ```json
    {
      "error": {
        "code": "RESOURCE_NOT_FOUND",
        "message": "El recurso solicitado no existe.",
        "details": "ID 12345 no encontrado en la tabla users."
      }
    }
    ```
*   **Logging:** Registrar errores críticos en un sistema de logging centralizado (no solo `console.log`), incluyendo stack traces y contexto relevante.
*   **Frontend:** Capturar errores de red y mostrar feedback amigable al usuario (Toasts, Modales) sin exponer detalles técnicos sensibles.

---
**Nota:** Estas reglas son de cumplimiento obligatorio para cualquier código generado o modificado por la IA.
