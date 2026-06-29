# TaskFlow AI

A full-stack SaaS application for AI-powered task and project management, built with a clean architecture backend and a React frontend.

## Features

- **Authentication** — Register, email verification, login, JWT refresh token rotation with reuse-attack detection, Google/GitHub OAuth
- **Organizations** — Multi-tenant org management with invite system
- **RBAC** — Four-role hierarchy: Owner → Admin → Manager → Member
- **Task Management** — *(in progress)*
- **AI Integration** — *(planned)*

## Tech Stack

**Backend**
- TypeScript · Node.js · Express
- PostgreSQL · Drizzle ORM
- JWT / OAuth2 (Passport.js — Google, GitHub)
- Winston logging · Zod validation
- Docker

**Frontend**
- React · TypeScript
- MUI (Material UI)
- React Hook Form · Zod
- React Router

## Architecture

Clean architecture with strict separation of concerns:

```
src/
├── domain/          # Interfaces, entities, errors
├── application/     # Use cases
├── infrastructure/  # DB repositories, external services
└── presentation/    # Controllers, routes, middleware
```

Each module (auth, organization, tasks) follows this layered structure independently.

## Getting Started

```bash
# Clone & install
git clone https://github.com/amir-source-hub/taskflow
cd taskflow
pnpm install

# Set environment variables
cp .env.example .env

# Run database migrations
pnpm db:migrate

# Start dev server
pnpm dev
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_ACCESS_SECRET` | Access token signing key |
| `JWT_REFRESH_SECRET` | Refresh token signing key |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID |
| `GITHUB_CLIENT_ID` | GitHub OAuth client ID |
| `SMTP_*` | Email delivery config |

## Testing

```bash
pnpm test
```

19 tests covering registration, auth flows, token rotation, and reuse detection.

## License

MIT
