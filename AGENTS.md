# AGENTS.md — 09-webhooks

Receptor de webhooks de GitHub que notifica a Discord.

## Stack

- Express 5.1.0
- TypeScript 5.8.3

## Comandos

Gestor de paquetes: `npm`.

| Comando | Ejecuta |
|---|---|
| `npm run dev` | `tsnd --respawn --clear src/app.ts` |
| `npm run build` | `rimraf ./dist && tsc` |
| `npm start` | `npm run build && node dist/app.js` |

## Estructura

| Ruta | Contenido |
|---|---|
| `src/presentation/github/` | Controller del webhook |
| `src/presentation/middlewares/` | Verificación de firma SHA-256 |
| `src/presentation/services/` | Discord y GitHub |
| `src/interfaces/` | Payloads |

## Arquitectura

- GitHub → `POST /api/github` → firma → mensaje según evento → Discord.

## Convenciones

- Evento nuevo: interfaz + caso en `github.service.ts`.

## Precauciones

- Para recibir webhooks en local se necesita un túnel público.
- El secreto del webhook debe coincidir con el usado en la verificación.
- Variables de entorno: `PORT`, `DISCORD_WEBHOOK_URL`. No versionar valores reales.

Más detalle en [README.md](./README.md).
