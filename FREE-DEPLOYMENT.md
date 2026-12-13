# Isolated free demo

`render.yaml` creates a static Next.js frontend and an Express API on Render Free. Create a separate Neon PostgreSQL database for this demo and enter its connection string only as the API service's `DATABASE_URL` in Render. The API applies the checked-in PostgreSQL migration on startup. Render generates separate access and refresh signing secrets.

This branch changes the backend from a fixed local SQLite file to PostgreSQL. It does not migrate old local `dev.db` data. Use a new, empty database; do not run its migration against an existing application database.

After deployment, verify `/health`, register a disposable account, log in, create/edit/toggle/delete a task, and confirm the task persists after the free API sleeps and wakes. Render Free may take several seconds to wake the idle API. The static frontend does not use web-service instance hours.
