# Prompt Lab Pro

Aplicación Next.js para diseñar prompts de imagen, video, animación y cinemáticas. Base recuperada del archivo `promptlab_actualizado.zip` de Firebase Studio.

## Desarrollo local

```sh
npm ci
npm run dev
```

Abrir http://localhost:3000/generator. El generador de prompts usa plantillas deterministas, no llama a modelos ni consume créditos. El catálogo y el historial local son funciones distintas de la generación multimedia. Firebase y Genkit requieren configuración propia para las funciones que los utilizan (ver `.env.example`); no se incluyen credenciales. El arranque completo sin Firebase y las reglas de acceso aún se deben comprobar.

```sh
npm run typecheck
npm run build
```

## Coordinación

GPT y Antigravity comparten el repositorio. Consultar [AGENTS.md](AGENTS.md) y [HANDOFF.md](HANDOFF.md). No hay conexión automática activa con Antigravity solo por publicar este repositorio. Atlas Motion se mantiene separado; integración futura mediante un contrato de prompts versionado.

No se ha elegido una licencia de distribución del proyecto. Auditar dependencias y activos antes de uso comercial.
