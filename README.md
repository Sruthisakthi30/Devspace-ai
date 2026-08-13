# DevSpace AI

**Intelligent Collaborative Code & Project Management Platform**

> "Build. Collaborate. Manage. Grow."

Built for 22MDC55 / Full Stack Application Development Lab — M.Sc. Decision and Computing Sciences, 2024 Batch, Semester V.

## Status

This project is being built incrementally, phase by phase. Sections below are filled in as each phase completes and is verified working — nothing here describes a feature that doesn't actually exist yet.

- [x] Phase 1 — Project Setup
- [ ] Phase 2 — Authentication
- [ ] Phase 3 — Database
- [ ] Phase 4 — Project CRUD
- [ ] Phase 5 — Dashboard
- [ ] Phase 6 — Code Editor
- [ ] Phase 7 — Admin
- [ ] Phase 8 — Advanced Features
- [ ] Phase 9 — Testing
- [ ] Phase 10 — GitHub
- [ ] Phase 11 — Deployment

## Tech Stack

- **Frontend:** React 19 (Vite), React Router, Context API, Axios, Tailwind CSS, Recharts, Monaco Editor
- **Backend:** Node.js, Express, MVC architecture
- **Database:** MongoDB Atlas, Mongoose
- **Auth:** JWT, bcrypt

## Project Structure

```
devspace-ai/
├── client/                 # React frontend (Vite)
│   └── src/
│       ├── components/     # Reusable UI components
│       ├── pages/          # Route-level pages
│       ├── layouts/        # Shared page layouts (sidebar, navbar shells)
│       ├── context/        # AuthContext, ThemeContext, etc.
│       ├── hooks/          # Custom hooks
│       ├── services/       # Axios service modules per resource
│       ├── utils/          # Helpers
│       ├── routes/         # Route guards (ProtectedRoute, AdminRoute)
│       └── styles/         # Global CSS / design tokens
└── server/                 # Express backend
    ├── config/             # DB connection, env config
    ├── controllers/        # Route handlers / business logic entry points
    ├── middleware/         # Auth, error handling, validation
    ├── models/             # Mongoose schemas
    ├── routes/             # Express routers
    ├── services/           # Business logic (e.g. AI provider abstraction)
    ├── utils/              # Helpers
    └── validators/         # Request validation
```

## Getting Started (Phase 1)

### Backend

```bash
cd server
cp .env.example .env   # fill in MONGO_URI, JWT_SECRET once available
npm install
npm run dev             # http://localhost:5000
```

Without `MONGO_URI` set, the server still boots (useful for verifying setup before Phase 3 wires up the database) and exposes:

```
GET /api/health
```

### Frontend

```bash
cd client
npm install
npm run dev              # http://localhost:5173
```

The Vite dev server proxies `/api/*` to `http://localhost:5000`, so the frontend can call the backend without CORS friction in development.

## Environment Variables

See `server/.env.example` and `client/.env.example`. Real `.env` files are never committed (see `.gitignore`).

## Documentation

Full documentation (problem statement, architecture, API reference, database schema, ER diagram, deployment guide) will be added as each phase completes, in this README and in `/docs`.

## License

Academic project — for coursework submission.
