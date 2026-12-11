# Picket

Picket is a candidate screening platform designed to help recruiting teams spot AI-written resumes and pasted AI answers. It parses uploaded resumes, runs background AI screening checks, sends short skill checks with typing/paste detection, and pushes live status updates over Socket.IO.

## Table of Contents

- [Overview](#overview)
- [Architecture and Monorepo Structure](#architecture-and-monorepo-structure)
- [Screening Pipeline](#screening-pipeline)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [Environment Configuration](#environment-configuration)
- [Getting Started](#getting-started)
- [Monorepo Scripts](#monorepo-scripts)
- [API and Real-Time Events](#api-and-real-time-events)
- [License](#license)

## Overview

Hiring teams face high volumes of AI-generated resumes and copy-pasted application answers. Picket screens incoming applications in the background by:

- Checking resume text for AI-generated styling, buzzword stuffing, and hidden prompt-injection attempts.
- Cross-checking applicant details against public web footprints via Tavily search and LLM analysis.
- Generating a short, role-tailored question and checking whether the applicant typed their own answer or pasted it.
- Updating recruiter dashboards in real time via Socket.IO.

## Architecture and Monorepo Structure

Picket is an npm workspaces monorepo split into `client/` and `server/`:

```text
picket/
├── package.json                       # Root workspace manifest and scripts
├── client/                            # React + Vite SPA
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── src/
│       ├── main.jsx                   # React mount + AuthProvider
│       ├── App.jsx                    # View switching, React Query, Socket.IO
│       ├── api/index.js               # Axios instance and API helpers
│       ├── context/AuthContext.jsx    # JWT auth state
│       └── components/
│           ├── ProjectsView.jsx       # Job openings overview
│           ├── ProjectDetailView.jsx  # Single project stats and pipeline
│           ├── PipelineTable.jsx      # Grouped stage table with audit notes
│           ├── PipelineShared.jsx     # Shared stage metadata, score bar, sorting
│           ├── CandidatesPage.jsx     # Filterable, sortable candidate directory
│           ├── CandidatesToolbar.jsx  # Search, stage, and score filters
│           ├── CandidateDrawer.jsx    # Slide-over candidate summary and resume
│           ├── UploadModal.jsx        # Single and bulk PDF upload modal
│           ├── NewProjectModal.jsx    # Create job project modal
│           ├── PoWChallenge.jsx       # Public applicant verification quiz
│           ├── AnalyticsPage.jsx      # Funnel, confidence, volume, and project charts
│           ├── SettingsPage.jsx       # Profile, security, and team UI
│           ├── charts/                # FunnelChart, ConfidenceDonut, VolumeBarChart, ProjectComparison
│           ├── auth/                  # Login, Register, SplashScreen, ProfileMenu
│           └── landing/               # Landing, Guide, Checks, Features, Demo, Docs, Legal
└── server/                            # Express 5 API + BullMQ worker
    ├── package.json
    ├── server.js                      # Express app, MongoDB connection, Socket.IO
    ├── config/env.js                  # Environment variable exports
    ├── middleware/auth.js             # JWT verification and role checks
    ├── models/
    │   ├── User.js                    # Recruiter/admin account schema
    │   ├── Project.js                 # Hiring project schema
    │   └── Candidate.js               # Candidate, audit trail, and quiz schema
    ├── routes/
    │   ├── auth.js                    # Register, login, current user
    │   ├── projects.js                # Project CRUD + per-stage stats
    │   ├── candidates.js              # Upload, list, re-screen, and quiz endpoints
    │   └── analytics.js               # MongoDB aggregation metrics
    └── services/
        ├── agentQueue.js              # BullMQ queue & worker (inline fallback on Vercel)
        ├── emailService.js            # Simulated email outbox (console + emails_sent.log)
        └── agents/
            ├── detectorAgent.js       # AI styling & prompt-injection check (OpenRouter)
            ├── osintAgent.js          # Web footprint check (Tavily + OpenRouter)
            └── powAgent.js            # Role-tailored quiz generator (OpenRouter)
```

## Screening Pipeline

```text
[ Resume Upload (PDF / text) ]
              |
              v
+-------------------------------------------------------------------+
|                        Express REST API                           |
|  - Multer buffers upload in memory; pdf-parse extracts PDF text   |
|  - powAgent generates a short role-tailored question (OpenRouter) |
|  - Candidate saved in MongoDB with pipeline_status: 'processing'  |
+---------------------------------+---------------------------------+
                                  |
                                  v
+-------------------------------------------------------------------+
|                       BullMQ Agent Queue                          |
|     (Redis-backed worker; runs inline when VERCEL env is set)     |
+---------------------------------+---------------------------------+
                                  |
            +---------------------+---------------------+
            |                                           |
            v                                           v
+-----------------------+                   +-----------------------+
|    Detector Agent     |                   |     OSINT Agent       |
| - OpenRouter analysis |                   | - Tavily web search   |
| - AI styling & prompt |                   | - OpenRouter profile  |
|   injection check     |                   |   consistency check   |
| - Keyword fallback    |                   | - Heuristic fallback  |
+-----------+-----------+                   +-----------+-----------+
            |                                           |
            +---------------------+---------------------+
                                  |
                                  v
+-------------------------------------------------------------------+
|                   Scoring & Assessment Outbox                     |
|  - Averages scores -> 'high_signal', 'audit_required', or         |
|    'high_noise'                                                   |
|  - Logs public quiz link (/?assess=<id>) for non-noise candidates |
|  - Emits Socket.IO 'candidate_updated' event to dashboards        |
+---------------------------------+---------------------------------+
                                  |
                                  v
+-------------------------------------------------------------------+
|                 Applicant Quiz (PoWChallenge.jsx)                 |
|  - Candidate opens /?assess=<id> without needing an account       |
|  - Tracks typing events, paste events, and completion time        |
|  - PATCH /api/candidates/:id/pow grades answer & paste flag       |
+-------------------------------------------------------------------+
```

## Key Features

### Background Screening Agents
- **Detector Agent (`detectorAgent.js`)**: Sends resume text to OpenRouter (`google/gemini-2.0-pro-exp-02-05:free`) to score AI-generated writing patterns and prompt-injection attempts, with a local keyword fallback if the API call fails.
- **OSINT Agent (`osintAgent.js`)**: Runs a Tavily web search (`"<name>" LinkedIn GitHub portfolio`) and sends the search snippets plus resume excerpt to OpenRouter to check for profile inconsistencies, with a heuristic fallback.
- **Quiz Generator (`powAgent.js`)**: Generates a brief logic or coding question tailored to the project title via OpenRouter (`meta-llama/llama-3.3-70b-instruct:free`), with local fallback questions.
- **Simulated Email Outbox (`emailService.js`)**: Writes assessment invitation emails (containing `/?assess=<candidateId>`) to stdout and `server/emails_sent.log`.

### Recruiter Dashboard
- **Projects (`ProjectsView.jsx`, `ProjectDetailView.jsx`)**: Create, edit, and delete hiring projects with department, location, headcount, and live per-stage counts.
- **Pipeline & Directory (`PipelineTable.jsx`, `CandidatesPage.jsx`)**: Grouped stage tables and a searchable, filterable candidate directory with one-click re-screening.
- **Candidate Drawer (`CandidateDrawer.jsx`)**: Slide-over view showing AI risk score, stage, quiz score, screening notes, and extracted resume text.
- **Analytics (`AnalyticsPage.jsx`)**: Funnel conversion, confidence distribution, daily application volume, average screening time, and project comparison charts.
- **Real-Time Updates**: Socket.IO broadcasts `candidate_updated` whenever background screening or a candidate quiz finishes.

### Pipeline Stages
| Internal Status | UI Label | Meaning |
| --- | --- | --- |
| `processing` | Reviewing | Queued or currently being screened |
| `high_signal` | Strong | Low AI risk or passed verification quiz |
| `audit_required` | Flagged | Moderate risk; review recommended |
| `high_noise` | Weak | High AI risk, wrong quiz answer, or paste detected |
| `rejected` | Declined | Declined applicant |

## Technology Stack

### Client (`client/`)
- React 19, Vite 8
- TanStack React Query 5
- Tailwind CSS 4, PostCSS, Autoprefixer
- Axios, `socket.io-client` 4, Lucide React

### Server (`server/`)
- Node.js (CommonJS), Express 5
- MongoDB with Mongoose 9
- BullMQ 5, Redis (`ioredis` 5)
- Socket.IO 4
- Multer 2, `pdf-parse` 2
- `jsonwebtoken`, `bcryptjs`, `cors`, `dotenv`
- OpenRouter API & Tavily Search API

## Environment Configuration

Create a `.env` file in `server/`:

| Variable | Required | Description | Default |
| --- | --- | --- | --- |
| `PORT` | No | Server listening port | `5000` |
| `MONGO_URI` | Yes | MongoDB connection URI | `mongodb://127.0.0.1:27017/picket` |
| `JWT_SECRET` | Yes | Secret key for signing JWT access tokens (15m expiry) | — |
| `OPENROUTER_API_KEY` | Yes | API key for Detector, OSINT, and Quiz agents | — |
| `TAVILY_API_KEY` | Yes | API key for OSINT web footprint search | — |
| `FRONTEND_URL` | No | Frontend origin for Socket.IO CORS and quiz links | `http://localhost:5173` |
| `REDIS_URL` | No | Full Redis connection URL (supports TLS / Upstash) | — |
| `REDIS_HOST` | No | Local Redis host (used when `REDIS_URL` is unset) | `127.0.0.1` |
| `REDIS_PORT` | No | Local Redis port (used when `REDIS_URL` is unset) | `6379` |

Optional client variable (`client/.env`):

| Variable | Description | Default |
| --- | --- | --- |
| `VITE_API_URL` | Backend API base URL | `http://localhost:5000` in dev, `window.location.origin` in prod |

## Getting Started

### Prerequisites
- Node.js 18+ and npm 9+
- MongoDB (local or Atlas)
- Redis (local on port 6379 or managed via `REDIS_URL`)
- OpenRouter and Tavily API keys

### Installation

```bash
git clone <repository-url>
cd picket
npm install
```

Add `server/.env` with the variables above, then start both workspaces:

```bash
npm run dev
```

Or run them separately:

```bash
npm run dev --workspace=server
npm run dev --workspace=client
```

Access the client at `http://localhost:5173` and the API at `http://localhost:5000`.

### Production Build

```bash
npm run build
npm run start
```

## Monorepo Scripts

- `npm run dev`: Runs `client` (Vite) and `server` (nodemon) concurrently.
- `npm run build`: Builds workspaces with a build script (`client`).
- `npm run start`: Starts the production Express server (`node server.js`).

## API and Real-Time Events

### REST Endpoints

#### Auth (`/api/auth`)
- `POST /api/auth/register`: Create an account (first user becomes `admin`; subsequent users become `recruiter`).
- `POST /api/auth/login`: Authenticate and receive a JWT access token.
- `GET /api/auth/me`: Return the authenticated user profile.

#### Projects (`/api/projects`, auth required)
- `GET /api/projects`: List the user's projects with per-stage candidate stats.
- `POST /api/projects`: Create a project (`title`, `department`, `location`, `description`, `headcount`).
- `GET /api/projects/:id`: Fetch a single project with stats.
- `PATCH /api/projects/:id`: Update project fields (`title`, `department`, `location`, `description`, `headcount`, `status`).
- `DELETE /api/projects/:id`: Permanently delete a project and its associated candidates.

#### Candidates (`/api/candidates`)
- `POST /api/candidates/upload` *(auth)*: Upload a single resume (`multipart/form-data`), generate a quiz question, and queue screening.
- `POST /api/candidates/bulk-upload` *(auth)*: Upload up to 20 resumes in one request and queue screening.
- `GET /api/candidates` *(auth)*: List candidates for the authenticated user (optional `?projectId=<id>`).
- `GET /api/candidates/:id` *(auth)*: Retrieve a single candidate record.
- `POST /api/candidates/:id/screen` *(auth)*: Reset and re-queue screening for a candidate.
- `DELETE /api/candidates/orphans` *(auth)*: Delete the user's candidates without a `projectId`.
- `GET /api/candidates/public-assessment/:id` *(public)*: Fetch quiz question and completion status for an applicant link.
- `PATCH /api/candidates/:id/pow` *(public)*: Submit quiz answer, typing/paste logs, and completion time.

#### Analytics (`/api/analytics`, auth required)
- `GET /api/analytics`: Return summary counts, confidence buckets, average screening time, daily volume, and project comparisons (supports `?projectId=<id>&days=30`).

### WebSocket Events (`Socket.IO`)
- `candidate_updated`: Broadcast with `{ candidateId }` when background screening finishes, re-screening is triggered, or a candidate submits their quiz.

## License

This project is licensed under the ISC License.
