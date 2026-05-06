# Complaint Registration System

A small full-stack app where citizens file civic complaints (Water, Electricity, Road, Health, Sanitation, Education, Other), an Admin manages Officers, and Officers / Admins review submissions.

- **Backend** — Node.js + Express + raw `pg` against PostgreSQL. JWT auth (bcrypt password hashing).
- **Frontend** — React (CRA) + MUI + Redux Toolkit + axios + react-router-dom.

> The original `backend/README.md` was a stale leftover from an unrelated "foodHub" project; ignore it. Likewise `backend/models/` (deleted) was dead Mongoose code from that same project — the real data layer is raw `pool.query` calls in `backend/controllers/`.

## Prerequisites

- Node.js 18+ (any recent LTS works)
- PostgreSQL 14+ running locally
- `psql` on PATH

## Setup

### 1. Clone

```bash
git clone https://github.com/PallaviR06/complaint-system.git
cd complaint-system
```

### 2. Configure

Copy the sample env files and adjust if needed:

```bash
cp backend/.env.example backend/.env
# frontend/.env is committed with sensible defaults
```

Defaults assume Postgres on `localhost:5432`, user `postgres` / password `root`, database `clg_project`. Backend listens on **4000**, frontend on **3001**.

### 3. Database

```bash
# Create the database (idempotent — safe to re-run)
psql -U postgres -h localhost -p 5432 -c "CREATE DATABASE clg_project;"

# Apply schema and seed data
psql -U postgres -h localhost -p 5432 -d clg_project -f backend/sql/001_schema.sql
psql -U postgres -h localhost -p 5432 -d clg_project -f backend/sql/002_seed.sql
```

The seed creates 3 users you can use immediately:

| Role    | Email               | Password    |
|---------|---------------------|-------------|
| Admin   | admin@cms.local     | Admin@123   |
| Officer | officer@cms.local   | Officer@123 |
| User    | user@cms.local      | User@123    |

### 4. Install + run

In two terminals:

```bash
# Terminal 1 — backend on http://localhost:4000
cd backend && npm install && npm start

# Terminal 2 — frontend on http://localhost:3001
cd frontend && npm install && npm start
```

Open **http://localhost:3001** in a browser.

## Project layout

```
backend/
  app.js                 — Express bootstrap (dotenv, CORS, JSON, error handler)
  db.js                  — pg Pool, env-driven
  controllers/           — request handlers (raw SQL via pg.Pool)
  routes/                — Express routers
  middleware/auth.js     — verifyUser (JWT bearer token check)
  validation/            — Joi schemas
  sql/001_schema.sql     — DDL (re-runnable)
  sql/002_seed.sql       — seed data (re-runnable)

frontend/
  src/api/axios.js       — axios instance (baseURL from env, auth interceptor, 401 redirect)
  src/components/        — MUI components (forms, tables, dialogs)
    AdminComponents/     — admin-only screens (CreateOfficer, OfficerComponent, EditOfficerDetails)
    UserComponents/      — user-facing screens (DashBoard, ComplaintsComponent, ProfileSettings, ViewComplaints, Header, Sidebar)
  src/Redux/             — Redux Toolkit store + ComplaintSlice
  src/App.js             — routes + role gating
```

## Roles

`role_id` is hard-coded in both backend (filters) and frontend (`RoleBasedRoute`):

- `1` = Officer
- `2` = User (citizen)
- `3` = Admin

## Changelog

See [`CHANGELOG.md`](./CHANGELOG.md) for the bug fixes / security patches / cleanup applied during the 2026-05-03 setup-and-cleanup pass.
