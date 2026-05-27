# Deploy Guardrails

Regla: NO ejecutar `vercel deploy` manual.

Usar siempre:
- `npm run deploy:prod:web` (en gvintell-premium-web)
- `npm run deploy:prod:app` (en Gvintell)

Cada script valida `.vercel/project.json` antes de publicar.
