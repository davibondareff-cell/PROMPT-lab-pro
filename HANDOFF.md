# Handoff de desarrollo

Estado inicial: importación de la versión existente de Prompt Lab Pro. El generador es determinista; no genera videos directamente. Los módulos Firebase y Genkit existen pero su configuración no se incluye.

## Cola inicial

| ID | Responsable | Trabajo | Estado |
|---|---|---|---|
| PL-001 | Antigravity | Clonar, npm ci, comprobar typecheck/build e iniciar la interfaz en Windows. Reportar errores reproducibles. | Pendiente |
| PL-002 | GPT | Revisar el constructor de prompts y diseñar perfiles por modelo, consistencia y tomas, con pruebas. | Pendiente |
| PL-003 | Antigravity | Auditar Firebase/Genkit y garantizar que el recorrido gratuito funcione sin API. | Pendiente (tras PL-001) |
| PL-004 | GPT + Antigravity | Diseñar contrato de exportación hacia Atlas Motion, sin acoplar repositorios. | Pendiente (tras PL-002) |

Cada agente crea su rama, registra resultados en este archivo y comunica los conflictos antes de fusionar. No instalar servicios de pago. Las tareas no se ejecutan automáticamente por publicar este archivo.
