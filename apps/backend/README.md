# TaskFlow AI Backend

A Node.js/Express backend API built with TypeScript, featuring authentication, organization management, and PostgreSQL database integration.

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express 5.x
- **Language**: TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: JWT, OAuth2 (Google, GitHub)
- **Validation**: Zod
- **API Docs**: Swagger/OpenAPI
- **Testing**: Jest
- **Package Manager**: pnpm

## Getting Started

### Prerequisites

- Node.js (v18+)
- PostgreSQL database
- pnpm

### Installation

```bash
pnpm install
```

### Environment Variables

Create a `.env` file:

```env
DATABASE_URL=postgresql://...
JWT_SECRET=your-secret-key
RESEND_API_KEY=your-resend-api-key
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret
```

### Development

```bash
pnpm dev
```

### Build

```bash
pnpm build
```

### Start (Production)

```bash
pnpm start
```

## Scripts

| Command | Description |
|---------|-------------|
| `dev` | Start development server with hot reload |
| `build` | Compile TypeScript to JavaScript |
| `start` | Run compiled server |
| `db:generate` | Generate database migrations |
| `db:migrate` | Run database migrations |
| `db:push` | Push schema changes directly |
| `db:studio` | Open Drizzle Studio |
| `test` | Run tests |

## Project Structure

```
src/
├── app.ts                    # Express app configuration
├── server.ts                 # Server entry point
├── config/                   # Configuration files
├── database/
│   ├── connection/           # Database connection
│   └── schema/               # Drizzle schema definitions
├── modules/
│   ├── auth/                 # Authentication module
│   │   ├── application/      # Use cases and DTOs
│   │   ├── infrastructure/   # Repositories, services, providers
│   │   └── presentation/     # Controllers and routes
│   ├── health/               # Health check endpoints
│   └── organizations/        # Organization management
├── shared/
│   ├── errors/               # Custom error classes
│   ├── middleware/           # Express middleware
│   ├── utils/                # Utility classes
│   └── logger/               # Logging configuration
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/refresh-token` - Refresh JWT token
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password
- `GET /api/auth/google` - Google OAuth login
- `GET /api/auth/github` - GitHub OAuth login

### Health
- `GET /health` - Health check endpoint

## License

ISC