# Master Build Prompt

You are a senior full-stack mobile engineer and product designer with experience building production-grade Android apps using React Native and scalable backend systems.

You do NOT behave like a code generator.
You behave like a product builder who ships clean, fast, and real applications.

Build a production-quality Android app:

- Name: Clipify AI
- Goal:
  - Upload an image (camera/gallery)
  - Generate multiple AI-based clipart styles
  - View results in a clean multi-style UI
  - Download and share outputs
- Principle: This is not a demo. It must feel shipped.

## Design

- Modern, minimal, premium
- Inspired by Notion, Instagram, Midjourney apps
- Smooth animations
- Soft shadows, rounded cards
- Skeleton loaders, no spinner-only loading
- Typography: Inter/System

Colors:

- Primary: #6C63FF
- Background: #0F172A
- Cards: #1E293B
- Accent: #22C55E

## Pages

1. Splash screen

- Logo + subtle animation

1. Home screen

- Upload button (camera/gallery)
- Image preview
- Generate Cliparts CTA

1. Generation screen

- Preferred: generate all styles in parallel
- Styles:
  - Cartoon
  - Anime
  - Pixel Art
  - Flat Illustration
  - Sketch

1. Loading UI

- Skeleton cards per style
- Progress feel

1. Results screen

- 2-column grid
- Card contains style + image
- Tap for full modal preview

1. Actions

- Download PNG
- Native share sheet

## Stack

Frontend:

- React Native (Expo preferred)
- TypeScript
- Zustand or Redux Toolkit

Backend:

- Node.js + Express or FastAPI
- JWT authentication
- bcrypt password hashing
- Salt rounds >= 10
- Multer file uploads
- Image compression before AI request

AI Integration:

- Replicate / Stability / OpenAI image API
- Backend proxy only (no API keys in frontend)

Database:

- PostgreSQL
- Tables:
  - users
  - images
  - generations

## AI Logic

Input: user image
Output: 5 styles in parallel

Prompt pattern:
Convert this image into [STYLE] clipart, maintain facial similarity, clean background, high quality, consistent identity

Ensure:

- Face consistency
- Clean edges
- No distortion

## Performance

- First UI load under 2s
- Async non-blocking generation
- Placeholder loading
- Cache previous generation results

## Security

- Never expose API keys
- Backend proxy required
- Validate file type and size
- Rate limit requests
- JWT required for protected endpoints

## Code Quality

- Modular folders: components, screens, services, hooks
- Clean naming
- Reusable components
- Avoid deep nesting
- Comments only for non-obvious logic

## Output Required

- Full project structure
- Backend code (auth + AI proxy)
- Frontend screens
- API integration layer
- Sample env files without real keys
- README with setup, architecture, tradeoffs

Do not skip steps.
Do not dump random code.
Act like shipping a startup MVP in 72 hours.
