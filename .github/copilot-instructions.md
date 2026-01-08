# Aurelius Copilot Instructions

## Project Overview
Aurelius is a Google Photos management service with AI-powered duplicate detection and intelligent compression.

## Development Guidelines

### Architecture
- Monorepo structure with three workspaces: `backend`, `frontend`, `shared`
- Backend: Express.js API with TypeScript
- Frontend: React web application
- Shared: Common types and utilities

### Code Standards
- Use TypeScript for type safety
- Follow ESLint and Prettier configurations
- Write unit tests for all services
- Document API endpoints clearly

### Key Features
1. Google OAuth integration for authentication
2. AI-based image similarity detection
3. Duplicate photo identification
4. Smart compression algorithms

### Development Workflow
1. Create feature branches from `main`
2. Run `npm run dev` to start all services
3. Run `npm run build` before committing
4. Ensure no linting errors: `npm run lint`
5. Write tests for new features

### Environment Setup
- Copy `.env.example` to `.env.local`
- Configure Google OAuth credentials
- Set up database connection string
- Install all dependencies with `npm install`

### Important Files
- `backend/package.json` - Backend dependencies
- `frontend/package.json` - Frontend dependencies
- `shared/package.json` - Shared utilities
- Root `package.json` - Workspace configuration
