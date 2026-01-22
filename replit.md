# Bomb Rolls and Bowls - Restaurant Website

## Overview

A modern restaurant website for "Bomb Rolls and Bowls", built as a full-stack React application with an Express backend. The site features a visually rich, animation-heavy design inspired by food brand aesthetics, with menu browsing, special offers display, and a contact form. The application uses a PostgreSQL database for storing menu items, categories, offers, and customer messages.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with Vite for fast development and builds
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom CSS variables for theming (primary: firebrick red, accent: amber)
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Animations**: Framer Motion for page transitions and scroll-triggered animations
- **State Management**: TanStack Query (React Query) for server state and data fetching
- **Forms**: React Hook Form with Zod validation via @hookform/resolvers

### Backend Architecture
- **Framework**: Express 5 running on Node.js
- **API Design**: RESTful endpoints defined in `shared/routes.ts` with Zod schemas for type-safe request/response handling
- **Development**: Vite middleware integration for HMR during development
- **Production**: Static file serving from built assets

### Data Layer
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM with drizzle-zod for schema-to-validation integration
- **Schema Location**: `shared/schema.ts` contains all table definitions (categories, menuItems, offers, messages)
- **Migrations**: Drizzle Kit for schema management (`db:push` command)

### Project Structure
```
client/           # React frontend
  src/
    components/   # Reusable UI components
    pages/        # Route-level page components
    hooks/        # Custom React hooks (data fetching, utilities)
    lib/          # Utilities and query client setup
server/           # Express backend
  routes.ts       # API route handlers
  storage.ts      # Database access layer
  db.ts           # Database connection
shared/           # Shared between client/server
  schema.ts       # Drizzle table definitions
  routes.ts       # API route definitions with Zod schemas
```

### Key Design Patterns
- **Shared Types**: TypeScript types flow from Drizzle schema to both frontend and backend
- **Type-Safe API**: Route definitions in `shared/routes.ts` include method, path, input validation, and response schemas
- **Storage Interface**: `IStorage` interface in `server/storage.ts` abstracts database operations for testability
- **Component Architecture**: Presentational components separated from data-fetching logic via custom hooks

## External Dependencies

### Database
- **PostgreSQL**: Primary data store, connection via `DATABASE_URL` environment variable
- **connect-pg-simple**: PostgreSQL session store (available but not currently active)

### Third-Party Libraries
- **Radix UI**: Headless UI primitives for accessible components (dialog, dropdown, tabs, etc.)
- **Framer Motion**: Animation library for entrance animations and hover effects
- **Embla Carousel**: Carousel functionality for image galleries
- **Lucide React**: Icon library

### Build & Development
- **Vite**: Frontend build tool with React plugin
- **esbuild**: Backend bundling for production
- **tsx**: TypeScript execution for development
- **Drizzle Kit**: Database schema management

### Environment Requirements
- `DATABASE_URL`: PostgreSQL connection string (required)