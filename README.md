# TaskFlow

A simple full-stack task manager built with React + Vite (client) and Express + MongoDB (server). Designed for local development and small demos.

## Features
- JWT authentication (register / login)
- Protected CRUD task API
- React hooks and context for auth & tasks
- Tailwind CSS and dark mode

## Quick start (local)

Prereqs
- Node.js (LTS recommended)
- MongoDB (local or Atlas)
- Docker (optional, recommended for local MongoDB)

Install:
```bash
npm install
```

Using local MongoDB (Docker):
```bash
docker run -d --name task-mongo -p 27017:27017 -e MONGO_INITDB_DATABASE=taskmanager mongo:6
```
Update `.env` in repo root:
```
MONGODB_URI=mongodb://127.0.0.1:27017/taskmanager
PORT=3001
JWT_SECRET=your-dev-secret
```

Run server and client

Windows (CMD):
```cmd
set NODE_OPTIONS=--max-old-space-size=4096&& npm run server
```
Windows (PowerShell):
```powershell
$env:NODE_OPTIONS="--max-old-space-size=4096"; npm run server
```
Client (any shell):
```bash
npm run dev
```
Run both in one shell (after setting NODE_OPTIONS):
```bash
npm run dev:full
```

Health check:
```bash
curl http://localhost:3001/api/health
```

Notes
- If using MongoDB Atlas, ensure your IP is whitelisted in Atlas Network Access and set MONGODB_URI accordingly.
- If Vite crashes with OOM, increase NODE_OPTIONS as shown above.
- Client expects API at `http://localhost:3001/api` (see `src/services/api.ts`).

## Project structure (important)
- server/ — Express TypeScript server (index.ts, routes, models, middleware)
- src/ — React client (main.tsx, components, context, hooks, services)
- package.json — scripts & dependencies
- .env — local environment vars (not checked into repo)

## Deployment options (summary)
- Static client: Vercel / Netlify (build with `vite build`)
- Server: Render / Railway / Fly.io (set MONGODB_URI, JWT_SECRET)
- Container: Docker + docker-compose (I can add Dockerfiles if desired)

## Contributing
1. Fork
2. Create a branch
3. Open a PR with a clear description

## License
MIT

If you want, I can:
- add badges,
- add Dockerfile + docker-compose,
- add a build/start script for production.
```// filepath: d:\projects2025\project\README.md

# TaskFlow

A simple full-stack task manager built with React + Vite (client) and Express + MongoDB (server). Designed for local development and small demos.

## Features
- JWT authentication (register / login)
- Protected CRUD task API
- React hooks and context for auth & tasks
- Tailwind CSS and dark mode

## Quick start (local)

Prereqs
- Node.js (LTS recommended)
- MongoDB (local or Atlas)
- Docker (optional, recommended for local MongoDB)

Install:
```bash
npm install
```

Using local MongoDB (Docker):
```bash
docker run -d --name task-mongo -p 27017:27017 -e MONGO_INITDB_DATABASE=taskmanager mongo:6
```
Update `.env` in repo root:
```
MONGODB_URI=mongodb://127.0.0.1:27017/taskmanager
PORT=3001
JWT_SECRET=your-dev-secret
```

Run server and client

Windows (CMD):
```cmd
set NODE_OPTIONS=--max-old-space-size=4096&& npm run server
```
Windows (PowerShell):
```powershell
$env:NODE_OPTIONS="--max-old-space-size=4096"; npm run server
```
Client (any shell):
```bash
npm run dev
```
Run both in one shell (after setting NODE_OPTIONS):
```bash
npm run dev:full
```

Health check:
```bash
curl http://localhost:3001/api/health
```

Notes
- If using MongoDB Atlas, ensure your IP is whitelisted in Atlas Network Access and set MONGODB_URI accordingly.
- If Vite crashes with OOM, increase NODE_OPTIONS as shown above.
- Client expects API at `http://localhost:3001/api` (see `src/services/api.ts`).

## Project structure (important)
- server/ — Express TypeScript server (index.ts, routes, models, middleware)
- src/ — React client (main.tsx, components, context, hooks, services)
- package.json — scripts & dependencies
- .env — local environment vars (not checked into repo)

## Deployment options (summary)
- Static client: Vercel / Netlify (build with `vite build`)
- Server: Render / Railway / Fly.io (set MONGODB_URI, JWT_SECRET)
- Container: Docker + docker-compose (I can add Dockerfiles if desired)

## Contributing
1. Fork
2. Create a branch
3. Open a PR with a clear description

## License
MIT

If you want, I can:
- add badges,
- add Dockerfile + docker-compose,
- add a build/start script for production.
