## Getting Started with Aurelius

### Prerequisites
- **Node.js**: 18.0.0 or higher
- **npm**: 9.0.0 or higher (or yarn/pnpm)
- **Google Cloud Account**: For OAuth and Photos API access

### Installation Steps

#### 1. Clone and Navigate to Project
```bash
cd /Users/jehanzeb/_development/aurelius
```

#### 2. Install All Dependencies
```bash
npm install
```

This will install dependencies for all workspaces (backend, frontend, shared).

#### 3. Environment Configuration

**Backend Setup:**
```bash
# Copy example environment file
cp backend/.env.example backend/.env.local

# Edit with your values
# - GOOGLE_CLIENT_ID
# - GOOGLE_CLIENT_SECRET
# - DATABASE_URL (PostgreSQL)
```

**Frontend Setup:**
```bash
# Copy example environment file
cp frontend/.env.example frontend/.env.local
```

#### 4. Google OAuth Configuration

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project named "Aurelius"
3. Enable these APIs:
   - Google Photos Library API
   - Google+ API
4. Create OAuth 2.0 credentials:
   - Application type: Web application
   - Authorized redirect URIs: `http://localhost:3000/auth/google/callback`
5. Copy Client ID and Client Secret to `backend/.env.local`

#### 5. Start Development Servers

In the project root directory:

```bash
# Terminal 1: Build shared types (one-time or when types change)
npm run build

# Terminal 2: Start all development servers
npm run dev

# Expected output:
# Frontend running on http://localhost:3001
# Backend running on http://localhost:3000
```

### Verification

- Open http://localhost:3001 in your browser
- Click "Login with Google"
- Verify authentication flow completes successfully
- Check backend logs at http://localhost:3000/health

## Development Workflow

### Working with Workspaces

Each workspace is independent but can depend on shared:

```bash
# Run command in specific workspace
cd backend && npm run dev
cd frontend && npm run dev
cd shared && npm run build

# Or from root
npm run dev       # Runs all dev scripts
npm run build     # Builds all workspaces
npm run lint      # Lints all workspaces
```

### Making Changes

1. **Backend Changes**: Changes in `backend/src` automatically reload with ts-node
2. **Frontend Changes**: Changes in `frontend/src` automatically reload with Vite
3. **Type Changes**: Update `shared/src/types.ts` and rebuild shared workspace

### Debugging

**Backend Debugging:**
```bash
# Add debugger breakpoints, then run
cd backend
npm run dev

# Will pause at breakpoints in Chrome DevTools
```

**Frontend Debugging:**
- Use browser DevTools (F12)
- Redux DevTools extension recommended
- React DevTools extension recommended

## Available Commands

### Root Level
```bash
npm install      # Install all dependencies
npm run dev      # Start all dev servers
npm run build    # Build all workspaces
npm run test     # Run tests (when implemented)
npm run lint     # Lint all workspaces
```

### Backend
```bash
cd backend
npm run dev      # Start development server
npm run build    # Build TypeScript
npm run start    # Run built version
npm run test     # Run tests
npm run lint     # Lint code
```

### Frontend
```bash
cd frontend
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Lint code
npm run type-check # Check TypeScript
```

### Shared
```bash
cd shared
npm run build    # Build types
npm run lint     # Lint code
```

## Troubleshooting

### Issue: Port Already in Use
```bash
# Kill process on port 3000/3001
lsof -ti:3000 | xargs kill -9
lsof -ti:3001 | xargs kill -9
```

### Issue: Module Not Found Errors
```bash
# Reinstall dependencies
rm -rf node_modules
npm install

# Rebuild shared types
cd shared && npm run build
```

### Issue: OAuth Callback Error
- Verify Google OAuth credentials are correct
- Check `GOOGLE_CALLBACK_URL` matches Google Cloud configuration
- Ensure cookies are enabled in browser

### Issue: Cannot Connect to Backend
- Verify backend is running on port 3000
- Check `REACT_APP_API_URL` in frontend/.env.local
- Check CORS settings in backend/src/index.ts

## Next Steps

After successful setup:

1. **Create Database Schema**
   - Set up PostgreSQL
   - Create tables for users, photos, analysis results

2. **Implement Google Photos API**
   - Set up Google Photos client
   - Implement photo fetching

3. **Build UI Components**
   - Duplicate detection interface
   - Compression management dashboard
   - Photo comparison viewer

4. **Integrate AI Models**
   - Load TensorFlow.js models
   - Implement image similarity analysis

5. **Add Tests**
   - Unit tests for services
   - Integration tests for API
   - Component tests for UI

## Resources

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev)
- [Google Photos API](https://developers.google.com/photos)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Guide](https://vitejs.dev/guide/)

## Support

For questions or issues:
1. Check the [DEVELOPMENT.md](./DEVELOPMENT.md) guide
2. Review [ARCHITECTURE.md](./ARCHITECTURE.md) for design details
3. Check existing issues in Git repository
4. Create a new issue with detailed information

---

**Version**: 1.0.0  
**Last Updated**: January 2026
