# 09-webhooks

Receptor de webhooks de GitHub que notifica a Discord.

## Stack

- Express 5.1.0
- TypeScript 5.8.3

## Arquitectura

- GitHub → `POST /api/github` → firma → mensaje según evento → Discord.

### Estructura

| Ruta | Contenido |
|---|---|
| `src/presentation/github/` | Controller del webhook |
| `src/presentation/middlewares/` | Verificación de firma SHA-256 |
| `src/presentation/services/` | Discord y GitHub |
| `src/interfaces/` | Payloads |

## Puesta en marcha

```bash
npm install
cp .env.template .env   # completar valores
npm run dev
```

### Variables de entorno

Definidas a partir de `.env.template`:

- `PORT`
- `DISCORD_WEBHOOK_URL`

## Scripts

| Comando | Ejecuta |
|---|---|
| `npm run dev` | `tsnd --respawn --clear src/app.ts` |
| `npm run build` | `rimraf ./dist && tsc` |
| `npm start` | `npm run build && node dist/app.js` |

## Notas

- Para recibir webhooks en local se necesita un túnel público.
- El secreto del webhook debe coincidir con el usado en la verificación.
