# Pinnacle Warranties

A modern full-stack application built with TypeScript, featuring type-safe APIs and a seamless developer experience.

## 🏗️ Architecture

This is a **monorepo** built with:
- **pnpm workspaces** for package management
- **Turbo** for build orchestration and task running
- **TypeScript** throughout the entire stack

### Project Structure

```
pinnacle/
├── apps/
│   ├── server/     # Express.js backend with tRPC
│   └── web/        # React frontend with TanStack Start
└── packages/
    └── api/        # Shared tRPC API definitions
```

## 🛠️ Tech Stack

### Backend (`apps/server`)
- **Express.js** - Web server framework
- **tRPC** - End-to-end typesafe APIs
- **Prisma** - Type-safe ORM
- **PostgreSQL** - Database
- **Zod** - Schema validation

### Frontend (`apps/web`)
- **React 18** - UI library
- **TanStack Start** - Full-stack React framework
- **TanStack Router** - Type-safe routing
- **TanStack Query** - Data fetching and caching
- **Vite** - Build tool and dev server
- **tRPC Client** - Type-safe API client

### Shared (`packages/api`)
- **tRPC Routers** - Shared API definitions
- **Zod Schemas** - Validation schemas

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18 or higher)
- **pnpm** (v9.0.0)
- **PostgreSQL** database

### Installation

```bash
# Install dependencies
pnpm install

# Set up environment variables
# Copy .env.example files in apps/server and apps/web
```

### Database Setup

```bash
# Push Prisma schema to database
pnpm db:push

# Or run migrations
pnpm db:migrate

# Seed the database (optional)
cd apps/server && pnpm seed
```

### Development

```bash
# Start all apps in development mode
pnpm dev

# The web app will be available at http://localhost:3000
# The server will be available at http://localhost:4000 (or configured port)
```

### Building

```bash
# Build all packages and apps
pnpm build
```

## 📦 Available Scripts

- `pnpm dev` - Start all apps in development mode
- `pnpm build` - Build all packages and apps
- `pnpm lint` - Run linting across all packages
- `pnpm db:push` - Push Prisma schema changes to database
- `pnpm db:migrate` - Run Prisma migrations

## 🔧 Development

### Adding a New API Route

1. Create a new router in `packages/api/src/routers/`
2. Export it from `packages/api/src/routers/index.ts`
3. Import and add to the main router in `apps/server/src/trpcExpress.ts`

### Adding a New Page

1. Create a new route file in `apps/web/src/routes/`
2. TanStack Router will automatically pick it up

## 📝 License

Private - All rights reserved
