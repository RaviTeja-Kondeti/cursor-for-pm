# Cursor for PM

[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma-5.0-2D3748?style=flat-square&logo=prisma)](https://www.prisma.io/)
[![Claude API](https://img.shields.io/badge/Claude-API-orange?style=flat-square)](https://www.anthropic.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

An AI-native system that helps teams decide **what to build next**, not just how to build it.

Transform customer discovery data into engineering-ready specs with a full audit trail.

## Features

- **Upload customer interview transcripts** - Support for `.txt` and `.md` files
- **AI-powered insight extraction** - Automatically identifies pain points, feature requests, and patterns
- **Decision making** - Get a single, evidence-backed recommendation for what to build
- **Spec generation** - Engineering-ready product specifications with all sections
- **Engineering handoff** - Ordered tasks, API notes, data model changes, test plans

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Database**: PostgreSQL + Prisma
- **AI**: Anthropic Claude API
- **Monorepo**: npm workspaces

## Prerequisites

- Node.js 18+
- PostgreSQL 14+
- Anthropic API key

## Quick Start

### 1. Clone and Install

```bash
git clone <repo-url>
cd cursor-for-pm
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# Database
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/cursor_for_pm?schema=public"

# Anthropic API
ANTHROPIC_API_KEY="your-anthropic-api-key"

# File Storage
STORAGE_TYPE="local"
UPLOAD_DIR="./uploads"
```

### 3. Set Up Database

```bash
# Create the database
createdb cursor_for_pm

# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
cursor-for-pm/
├── apps/
│   └── web/                    # Next.js application
│       ├── app/                # App router pages
│       ├── components/         # React components
│       │   ├── ui/             # shadcn/ui components
│       │   └── project/        # Project-specific components
│       ├── actions/            # Server actions
│       └── lib/                # Utilities
│
├── packages/
│   ├── agents/                 # AI agent system
│   │   ├── runners/            # Agent execution logic
│   │   ├── prompts/            # Prompt templates
│   │   └── schemas/            # Zod validation schemas
│   │
│   ├── db/                     # Database package
│   │   └── prisma/             # Prisma schema
│   │
│   └── core/                   # Shared types and constants
│       ├── types/
│       └── constants/
│
└── uploads/                    # Local file storage (dev)
```

## Usage

### 1. Create a Project

Navigate to `/projects` and click "New Project".

### 2. Upload Transcripts

Upload customer interview transcripts in `.txt` or `.md` format. The system will automatically chunk and index the content.

### 3. Generate Insights

Click "Insights" to run the Insight Agent. It will:
- Extract pain points and feature requests
- Categorize and score severity
- Link each insight to evidence (exact quotes)

### 4. Make a Decision

Click "Decision" to run the Decision Agent. It will:
- Analyze all insights
- Recommend ONE feature to build
- Explain why alternatives were rejected
- Provide confidence scores

### 5. Generate Spec

Click "Spec" to run the Spec Agent. It will produce:
- Problem statement
- User stories
- Functional requirements
- Data model changes
- Acceptance criteria
- Open questions

### 6. Generate Handoff

Click "Handoff" to run the Handoff Agent. It will create:
- Ordered engineering tasks
- API notes
- Test plan
- Rollout plan

Or use "Run Full Pipeline" to execute all agents sequentially.

## Database Commands

```bash
# Generate Prisma client
npm run db:generate

# Push schema changes
npm run db:push

# Run migrations (production)
npm run db:migrate

# Open Prisma Studio
npm run db:studio
```

## Deployment

### Vercel

1. Push to GitHub
2. Import in Vercel
3. Add environment variables:
   - `DATABASE_URL` (use Vercel Postgres or external)
   - `ANTHROPIC_API_KEY`
   - `STORAGE_TYPE=s3` (for production)
   - S3 credentials if using S3

### Manual

```bash
npm run build
npm run start
```

## Agent Architecture

### InsightAgent
- Input: Document chunks
- Output: Structured insights with citations
- Validates: Evidence must be exact quotes from source

### DecisionAgent
- Input: All insights
- Output: ONE recommendation with rationale
- Validates: Must cite evidence, explain alternatives

### SpecAgent
- Input: Decision + insights
- Output: Complete product specification
- Validates: All 11 sections must be present

### HandoffAgent
- Input: Spec + decision
- Output: Engineering tasks + documentation
- Validates: Tasks must be ordered by dependencies

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

MIT
