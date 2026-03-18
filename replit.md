# Workspace

## Overview

AI Resume Screener — a full-stack web app that analyzes candidate CVs against job descriptions using AI, providing match scores, decisions (SHORTLIST/CONSIDER/REJECT), skill analysis, and recommendations.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **AI**: OpenAI via Replit AI Integrations (gpt-5.2)
- **Frontend**: React + Vite + Tailwind CSS + Framer Motion

## Structure

```text
artifacts-monorepo/
├── artifacts/
│   ├── api-server/         # Express API server
│   └── resume-screener/    # React + Vite frontend (root path /)
├── lib/
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   ├── db/                 # Drizzle ORM schema + DB connection
│   ├── integrations-openai-ai-server/  # OpenAI server integration
│   └── integrations-openai-ai-react/   # OpenAI React hooks
├── scripts/
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── tsconfig.json
└── package.json
```

## Key Features

- Paste a job description and candidate CV
- AI analyzes the fit using a strict hiring-manager persona (gpt-5.2)
- Returns: match score (0-100), decision (SHORTLIST/CONSIDER/REJECT), skill breakdown, recommendations
- Color-coded results, animated circular score, skill tags

## API Endpoints

- `GET /api/healthz` — health check
- `POST /api/screen` — screen a resume; body: `{ jobDescription, candidateCV }`

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all lib packages as project references.

## Running

- Frontend: `pnpm --filter @workspace/resume-screener run dev`
- API: `pnpm --filter @workspace/api-server run dev`
- Codegen: `pnpm --filter @workspace/api-spec run codegen`
