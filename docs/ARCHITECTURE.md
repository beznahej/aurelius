# Aurelius - Setup and Architecture Guide

## Project Overview

Aurelius is an advanced Google Photos management service that leverages artificial intelligence to:
- Detect and identify duplicate photos
- Provide intelligent suggestions for photo deletion
- Implement smart compression strategies for long-term storage

## Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend (React)                      │
│            Web Interface for User Interactions           │
└────────────────┬────────────────────────────────────────┘
                 │
                 │ HTTP/REST
                 │
┌────────────────▼────────────────────────────────────────┐
│                Backend (Express.js)                      │
├─────────────────────────────────────────────────────────┤
│ ├─ OAuth Authentication (Google)                        │
│ ├─ Photo Management API                                 │
│ ├─ Image Analysis Service (AI/ML)                       │
│ ├─ Compression Service                                  │
│ └─ Database Operations                                  │
└────────────────┬────────────────────────────────────────┘
                 │
        ┌────────┼────────┐
        │        │        │
   ┌────▼──┐ ┌──▼───┐ ┌──▼──────┐
   │Database│ │Google│ │TensorFlow│
   │(PG)   │ │Photos│ │.js      │
   └────────┘ └──────┘ └─────────┘
```

## Workspace Organization

### Frontend (`/frontend`)
**Technology**: React, TypeScript, Vite, Material-UI

**Key Components**:
- `src/pages/` - Page components (Login, Dashboard, Duplicates, Compression)
- `src/components/` - Reusable UI components
- `src/services/` - API client services
- `src/store/` - Redux state management

**Running**: `npm run dev` (runs on http://localhost:3001)

### Backend (`/backend`)
**Technology**: Express.js, TypeScript, Node.js

**Key Components**:
- `src/routes/` - API route handlers
- `src/services/` - Business logic (Google Photos, Image Analysis, Compression)
- `src/controllers/` - Request handlers
- `src/models/` - Data models and entities
- `src/config/` - Configuration (OAuth, Database)

**Running**: `npm run dev` (runs on http://localhost:3000)

### Shared (`/shared`)
**Technology**: TypeScript

**Contents**:
- `src/types.ts` - Common TypeScript interfaces
- `src/utils.ts` - Utility functions used across projects

## Core Workflows

### Authentication Flow
1. User clicks "Login with Google"
2. Frontend redirects to backend OAuth endpoint
3. Google OAuth callback returns to frontend with session
4. User credentials stored in Redux state
5. Subsequent API calls include authentication token

### Photo Analysis Flow
```
User Initiates Analysis
        │
        ▼
Frontend sends photo IDs to backend
        │
        ▼
Backend retrieves photos from Google Photos API
        │
        ▼
Images passed to Image Similarity Service
        │
        ▼
TensorFlow.js model extracts image features
        │
        ▼
Feature vectors compared for similarity
        │
        ▼
Duplicate matches stored in database
        │
        ▼
Results returned to frontend for display
```

### Compression Flow
```
User selects photos for compression
        │
        ▼
Analysis determines compression strategy
        │
        ▼
Backend applies compression algorithm
        │
        ▼
Compression job tracked with progress
        │
        ▼
Compressed images stored/returned
        │
        ▼
User notified of space savings
```

## Environment Configuration

### Backend (.env.local)
```env
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:3001

# Google OAuth
GOOGLE_CLIENT_ID=your_id
GOOGLE_CLIENT_SECRET=your_secret
GOOGLE_CALLBACK_URL=http://localhost:3000/auth/google/callback

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/aurelius

# Session
SESSION_SECRET=your_secret

# Image Processing
MAX_IMAGE_SIZE=52428800
SUPPORTED_FORMATS=image/jpeg,image/png,image/webp
SIMILARITY_THRESHOLD=0.85
```

### Frontend (.env.local)
```env
REACT_APP_API_URL=http://localhost:3000
```

## Implementation Status

### ✅ Completed
- Project scaffolding
- Workspace setup
- Route definitions
- Component structure
- Type definitions
- API client layer

### 🔄 In Progress / TODO
- [ ] Database schema and models
- [ ] Google Photos API integration
- [ ] OAuth implementation
- [ ] Image similarity ML model integration
- [ ] Compression algorithm implementation
- [ ] User interface implementation
- [ ] Error handling and logging
- [ ] Testing suite
- [ ] Deployment configuration

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Setup environment variables
cp backend/.env.example backend/.env.local
cp frontend/.env.example frontend/.env.local

# 3. Configure Google OAuth credentials
# Edit backend/.env.local with your credentials

# 4. Start development servers
npm run dev

# 5. Open browser
# Frontend: http://localhost:3001
# Backend: http://localhost:3000
```

## Next Steps

1. **Database Setup**: Configure PostgreSQL and implement TypeORM models
2. **OAuth Configuration**: Complete Google OAuth implementation
3. **Google Photos API**: Integrate Google Photos Library API
4. **ML Models**: Set up TensorFlow.js and pre-trained image models
5. **Image Processing**: Implement Sharp-based compression algorithms
6. **Testing**: Add Jest and React Testing Library tests
7. **Frontend UI**: Build out all UI components and flows
8. **Deployment**: Docker, CI/CD, and cloud deployment

## File Structure Reference

```
aurelius/
├── backend/
│   ├── src/
│   │   ├── config/        # Configuration files
│   │   ├── controllers/   # Request handlers
│   │   ├── models/        # Data models
│   │   ├── routes/        # API routes
│   │   ├── services/      # Business logic
│   │   ├── utils/         # Utility functions
│   │   └── index.ts       # Entry point
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   ├── store/         # Redux store
│   │   ├── App.tsx        # Root component
│   │   └── main.tsx       # Entry point
│   └── package.json
├── shared/
│   ├── src/
│   │   ├── types.ts       # Type definitions
│   │   ├── utils.ts       # Utilities
│   │   └── index.ts       # Export index
│   └── package.json
├── docs/                  # Documentation
└── package.json          # Root configuration
```

---

**Last Updated**: January 2026
**Project Codename**: Aurelius
**Version**: 1.0.0
