# Clipify AI Backend

Secure Node.js/Express API for auth, uploads, and AI clipart generation.

## Features

- JWT auth with bcrypt-hashed passwords (12 salt rounds default)
- Upload validation (type + max size)
- Image compression before generation
- Parallel style generation via provider proxy
- Rate limiting and secure headers
- PostgreSQL persistence via Prisma

## Run Locally

1. Install dependencies: `npm install`
2. Copy env file: `cp .env.example .env`
3. Run migrations: `npm run prisma:migrate`
4. Start server: `npm run dev`

## API

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/generate/cliparts` (Bearer token + multipart image)
- `GET /api/generate/history` (Bearer token)
- `GET /api/assets/:assetId`
