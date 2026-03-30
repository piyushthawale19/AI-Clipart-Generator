# Clipify AI

Production-focused Android-first React Native app + secure backend for AI clipart generation.

## What You Get

- Upload image from camera or gallery
- Generate 5 clipart styles in parallel
- Skeleton loading UX during async generation
- Results grid with preview modal
- Download PNG and native share actions
- JWT auth + bcrypt password hashing
- File validation, upload limits, and rate limiting
- Backend AI proxy (no frontend API keys)
- PostgreSQL schema for users, images, generations
- Cache-aware generation flow by image hash

## Monorepo Structure

```text
AI Clipart Generator/
  mobile/          Expo + React Native (TypeScript)
  backend/         Node.js + Express + Prisma (TypeScript)
  README.md
```

## Tech Stack

- Mobile: Expo, React Native, TypeScript, Zustand, React Navigation
- Backend: Node.js, Express, Prisma, PostgreSQL, JWT, bcrypt, multer, sharp
- AI: OpenAI image edits endpoint via backend proxy

## Setup

### 1) Backend

```bash
cd backend
npm install
cp .env.example .env
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

### 2) Mobile

```bash
cd mobile
npm install
cp .env.example .env
npm run start
```

Then run Android emulator/device from Expo.

## Environment Files

Backend env template is in backend/.env.example.

Mobile env template is in mobile/.env.example.

Important: On Android emulator, use `10.0.2.2` for localhost backend access.

## Core API Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/generate/cliparts` (multipart field: `image`)
- `GET /api/generate/history`
- `GET /api/assets/:assetId`

## Architecture Notes

- Mobile never talks directly to AI provider.
- Backend validates and compresses every upload before generation.
- Generation runs styles in parallel with distinct status tracking.
- Generated assets are returned via backend asset URLs.
- Existing user/image hash pair can return cached outputs.

## Tradeoffs

- Asset storage is in-memory for MVP speed; use S3/Azure Blob in production.
- Generation is synchronous per request for simpler client flow; queue worker (BullMQ/SQS) is better at scale.
- Auth flow is minimal email/password; production should add refresh tokens and email verification.

## Submission Checklist

- [ ] Backend connected to PostgreSQL
- [ ] OpenAI key configured in backend env
- [ ] Mobile base URL points to reachable backend
- [ ] Register/Login works
- [ ] Upload and generation works end to end
- [ ] Download/share works on physical device
