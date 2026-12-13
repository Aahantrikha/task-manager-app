# Task Manager frontend

This is the Next.js client for the Task Manager repository. It provides registration, login, and a task dashboard with create, edit, delete, status toggle, search, and pagination controls.

## Run locally

From this directory:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. The client sends API requests to `http://localhost:5000` by default. Set `NEXT_PUBLIC_API_URL` to use another API base URL.

The backend is in the sibling `../task-manager-backend/` directory. See the repository root README for backend setup and the current database limitations.

## Commands

```bash
npm run dev
npm run build
npm run start
npm run lint
```

Deployment instructions elsewhere in the repository are historical and have not been verified against the current backend.
