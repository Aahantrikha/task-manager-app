# Task Manager

A small full-stack task manager with a Next.js client and an Express API. Users can register and log in, then create, edit, delete, filter, search, and paginate their own tasks.

## Current implementation

- **Frontend:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, Axios, and React Hot Toast.
- **Backend:** Express 5 and TypeScript, Prisma 7 with the LibSQL adapter, SQLite, bcrypt, and JWT.
- The API listens on port 5000. The frontend defaults to that API URL and supports `NEXT_PUBLIC_API_URL` to point elsewhere.
- The dashboard requests five tasks per page and supports status filtering and title search.
- Backend task update and delete routes check that the task belongs to the authenticated user.

This repository contains application code, but no verified public deployment URL is documented here.

## Repository layout

```text
.
├── task-manager-backend/
│   ├── src/index.ts           # Express routes and server startup
│   ├── src/middleware/auth.ts # Access-token verification
│   └── prisma/                # SQLite schema and migration
├── task-manager-frontend/
│   └── src/app/               # Next.js login, registration, and dashboard
├── test-api.js                # Manual API smoke script
└── README.md
```

## Run locally

Prerequisites: Node.js compatible with the current Next.js and Prisma dependencies, and npm.

### 1. Configure the backend

From the repository root:

```bash
cd task-manager-backend
```

Create a local `.env` file with separate, strong values for the token secrets:

```env
JWT_SECRET=replace-with-a-long-random-secret
REFRESH_SECRET=replace-with-a-different-long-random-secret
DATABASE_URL=file:./dev.db
```

The Prisma CLI configuration reads `DATABASE_URL`. The current server creates its LibSQL adapter with the fixed URL `file:./dev.db`; changing `DATABASE_URL` alone does not change the database used at runtime.

Install dependencies and start the API:

```bash
npm install
npm run dev
```

The API should listen at `http://localhost:5000`.

### 2. Configure and start the frontend

In a second terminal, from the repository root:

```bash
cd task-manager-frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:3000`. Its API client defaults to `http://localhost:5000`. Set `NEXT_PUBLIC_API_URL` in the frontend environment when using another backend URL.

Register an account through the UI, then log in to open the dashboard.

## API routes

Authentication:

- `POST /auth/register` — register with email and password.
- `POST /auth/login` — return access and refresh JWTs.
- `POST /auth/refresh` — exchange a refresh token for a new access token.

Tasks (require a bearer access token):

- `GET /tasks?page=1&status=pending&search=...` — list the current user's tasks; page size is five.
- `POST /tasks` — create a task from a title.
- `PATCH /tasks/:id` — update a task.
- `PATCH /tasks/:id/toggle` — switch between `pending` and `done`.
- `DELETE /tasks/:id` — delete a task.

## Development commands

Run frontend commands from `task-manager-frontend/`:

```bash
npm run dev
npm run build
npm run start
npm run lint
```

Backend commands from `task-manager-backend/`:

```bash
npm run dev
npm run build
npm start
``

The backend's `npm test` script is currently a placeholder that exits with an error; no automated test suite is configured. The root `test-api.js` is a manual smoke script that assumes a running server and a pre-existing sample login, but the repository does not include a seed script for that account. It was not run as part of this documentation review.

## Security and deployment notes

The client stores both access and refresh tokens in browser local storage. The backend accepts JWTs and hashes passwords with bcrypt, but request validation and production hardening should be reviewed before exposing the service publicly. The deployment guides in this repository are historical and unverified; they describe a PostgreSQL migration and provider steps that do not match the current SQLite adapter and server configuration. No deployment has been validated.

## License

No root `LICENSE` file is present. The backend package metadata declares ISC; confirm the intended license for the complete repository before redistribution.
