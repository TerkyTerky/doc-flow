```
# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.
```

## 🏗️ Project Architecture
This is a Turborepo monorepo using **Bun** as the package manager.

### Directory Structure
```
├── apps/
│   ├── web/          # React + Vite frontend application (Tailwind CSS v4)
│   └── api/          # Elysia backend service (Drizzle ORM + MySQL + oRPC)
├── packages/
│   ├── editor/       # Custom Tiptap rich text editor component library
│   ├── eslint-config/        # Shared ESLint configurations
│   └── typescript-config/    # Shared TypeScript configurations
```

### Key Tech Stack
- **Frontend**: React 19, Vite, Tailwind CSS v4, Tiptap, TanStack Router/Query
- **Backend**: Elysia, Drizzle ORM, MySQL, oRPC
- **Monorepo**: Turborepo, Bun

## 🚀 Common Commands
Run these from the **root directory**:

### Development
```bash
bun dev              # Start all apps and packages in development mode
bun dev --filter=web          # Only start web frontend
bun dev --filter=api          # Only start API backend
bun dev --filter=@doc-flow/editor  # Only start editor package
```

### Build & Check
```bash
bun build            # Build all apps and packages
bun lint             # Run ESLint on all packages
bun check-types      # Run TypeScript type checking on all packages
bun format           # Format all code with Prettier
```

### API Database Commands (run from `apps/api/` or use filter)
```bash
bun db:generate      # Generate Drizzle migration files
bun db:push          # Push migrations to database
bun db:studio        # Open Drizzle Studio database management UI
```

## 📝 Editor Package Notes
The `@doc-flow/editor` package provides a custom block-based Tiptap editor:
- Custom paragraph node with drag handles and action buttons
- Slash menu for inserting different block types
- Built on Tiptap v3 with React node views
- Used by the `web` application for document editing

## ⚙️ Configuration Files
- `turbo.json`: Turborepo task configuration
- `bun.lock`: Bun dependency lockfile (use `bun install` to install dependencies)
- `packages/typescript-config/`: Shared TypeScript configs
- `packages/eslint-config/`: Shared ESLint configs
