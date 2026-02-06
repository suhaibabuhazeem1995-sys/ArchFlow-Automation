# ArchFlow AI

## Overview

ArchFlow AI is a web-based application that automates early-stage architectural workflows using AI agents. It helps architects and architecture students quickly generate design concepts, sustainability strategies, and image prompts from basic project inputs (building type, location, area, constraints, inspiration). The app converts project briefs into structured architectural outputs including concept narratives, design philosophies, spatial layouts, massing strategies, sustainability responses, and AI image generation prompts.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Full-Stack Structure
The project follows a monorepo pattern with three top-level directories:
- `client/` — React SPA (Vite + TypeScript)
- `server/` — Express.js API server (TypeScript, runs via tsx)
- `shared/` — Shared types, schemas, and route definitions used by both client and server

### Frontend (client/)
- **Framework**: React 18 with TypeScript
- **Bundler**: Vite with HMR in development
- **Routing**: Wouter (lightweight client-side router)
- **State/Data**: TanStack React Query for server state management
- **Forms**: React Hook Form with Zod resolvers for validation
- **UI Components**: shadcn/ui (new-york style) built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming. The design uses a monochromatic architectural palette with sharp corners (`--radius: 0rem`). Custom fonts: Outfit (display) and DM Sans (body)
- **Animations**: Framer Motion for page transitions and UI animations
- **Path aliases**: `@/` maps to `client/src/`, `@shared/` maps to `shared/`

### Backend (server/)
- **Framework**: Express.js on Node.js with TypeScript
- **Entry point**: `server/index.ts` creates HTTP server, registers routes, serves static files in production or Vite dev middleware in development
- **API pattern**: RESTful JSON API under `/api/` prefix. Route definitions are shared between client and server via `shared/routes.ts`
- **AI Agents** (`server/agents.ts`): Three specialized agents using OpenAI API (via Replit AI Integrations):
  1. Concept Generator — produces narrative, philosophy, spatial layout, massing strategy
  2. Sustainability Agent — generates climate-based design strategies
  3. Prompt Generator — creates image generation prompts
- **Build**: esbuild bundles server for production; Vite builds client to `dist/public`

### Database
- **Database**: PostgreSQL (required, connection via `DATABASE_URL` env var)
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Defined in `shared/schema.ts` and `shared/models/`. Key tables:
  - `users` — Replit Auth user records
  - `sessions` — Express session storage (required for Replit Auth)
  - `projects` — Main data table with input fields and AI-generated output fields
  - `conversations` / `messages` — Chat history for AI conversations
- **Migrations**: Use `npm run db:push` (drizzle-kit push) to sync schema to database

### Authentication
- **Method**: Replit OpenID Connect (OIDC) authentication via Passport.js
- **Session Store**: PostgreSQL-backed sessions using `connect-pg-simple`
- **Middleware**: `isAuthenticated` middleware protects API routes; user info accessed via `req.user.claims.sub`
- **Client-side**: `useAuth` hook fetches `/api/auth/user`, login redirects to `/api/login`

### Storage Pattern
- `server/storage.ts` — `DatabaseStorage` class implements `IStorage` interface for project CRUD
- `server/replit_integrations/auth/storage.ts` — Auth-specific user operations
- `server/replit_integrations/chat/storage.ts` — Chat/conversation storage

### Replit Integrations (server/replit_integrations/)
Pre-built modules for AI features:
- **auth/** — Replit OIDC auth setup, session management, user storage
- **chat/** — Conversation/message CRUD routes and storage
- **audio/** — Voice recording, streaming playback, speech-to-text/text-to-speech
- **image/** — Image generation via OpenAI's gpt-image-1 model
- **batch/** — Batch processing with rate limiting and retries (p-limit, p-retry)

### Key Scripts
- `npm run dev` — Development server with Vite HMR
- `npm run build` — Production build (Vite for client, esbuild for server)
- `npm start` — Run production build
- `npm run db:push` — Push Drizzle schema to PostgreSQL
- `npm run check` — TypeScript type checking

## External Dependencies

### Database
- **PostgreSQL** — Primary data store, required via `DATABASE_URL` environment variable

### AI / LLM Services
- **OpenAI API** (via Replit AI Integrations) — Used for all AI features:
  - Chat completions (gpt-5.1 model) for concept generation, sustainability analysis, prompt generation
  - Image generation (gpt-image-1 model)
  - Speech-to-text and text-to-speech
  - Configured via `AI_INTEGRATIONS_OPENAI_API_KEY` and `AI_INTEGRATIONS_OPENAI_BASE_URL` env vars

### Authentication
- **Replit OIDC** — OpenID Connect provider for user authentication
  - Requires `REPL_ID`, `ISSUER_URL`, and `SESSION_SECRET` environment variables

### Key Environment Variables
- `DATABASE_URL` — PostgreSQL connection string (required)
- `AI_INTEGRATIONS_OPENAI_API_KEY` — OpenAI API key via Replit integrations
- `AI_INTEGRATIONS_OPENAI_BASE_URL` — OpenAI base URL via Replit integrations
- `SESSION_SECRET` — Express session secret
- `REPL_ID` — Replit environment identifier
- `ISSUER_URL` — OIDC issuer URL (defaults to `https://replit.com/oidc`)