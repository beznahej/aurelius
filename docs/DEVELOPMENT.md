# Aurelius Development Guide

## Project Structure

```
aurelius/
├── backend/              # Express.js API server
├── frontend/             # React web application
├── shared/               # Shared types and utilities
├── docs/                 # Documentation
├── .github/              # GitHub configuration
├── package.json          # Root workspace configuration
└── tsconfig.json         # TypeScript configuration
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Google Cloud Console account with Google Photos Library API enabled

### Installation

```bash
# Navigate to project directory
cd aurelius

# Install dependencies for all workspaces
npm install
```

### Environment Setup

1. **Create backend environment file:**
   ```bash
   cp backend/.env.example backend/.env.local
   ```

2. **Create frontend environment file:**
   ```bash
   cp frontend/.env.example frontend/.env.local
   ```

3. **Configure Google OAuth:**
   - Go to [Google Cloud Console](https://console.cloud.google.com)
   - Create a new project
   - Enable Google Photos Library API
   - Create OAuth 2.0 credentials
   - Add your credentials to `backend/.env.local`

### Development Workflow

```bash
# Start all services in development mode
npm run dev

# In another terminal, build shared types
cd shared
npm run build

# Backend: http://localhost:3000
# Frontend: http://localhost:3001
```

### Build All Workspaces

```bash
npm run build
```

### Linting

```bash
npm run lint
```

## Key Features

### 1. Google Photos Integration
- OAuth 2.0 authentication
- Seamless photo sync
- Real-time metadata retrieval

### 2. AI-Powered Duplicate Detection
- Deep learning-based image similarity analysis
- Feature extraction using pre-trained models
- Configurable similarity thresholds

### 3. Smart Deletion Suggestions
- Analyzes EXIF data and metadata
- Considers image quality and resolution
- Provides confidence scores

### 4. Intelligent Compression
- **Lossless Mode**: Preserves all visual information
- **Lossy Mode**: Aggressive compression for storage
- **Adaptive Mode**: Smart selection based on image content

## API Endpoints

### Authentication
```
GET  /auth/google
GET  /auth/google/callback
GET  /auth/logout
GET  /auth/user
```

### Photos
```
GET  /api/photos
GET  /api/photos/:id
POST /api/photos/sync
```

### Analysis
```
POST /api/analysis/duplicates
GET  /api/analysis/results/:id
POST /api/analysis/suggestions
```

### Compression
```
POST /api/compression/analyze
POST /api/compression/compress
GET  /api/compression/status/:id
```

## Technology Stack

### Backend
- Express.js
- TypeScript
- Passport.js (OAuth)
- Sharp (Image Processing)
- TensorFlow.js (AI/ML)
- PostgreSQL (Database)

### Frontend
- React 18
- TypeScript
- Material-UI
- Redux Toolkit
- React Router
- Vite

### Shared
- TypeScript
- Type Definitions
- Utility Functions

## Database Schema (Coming Soon)

- Users table
- Photos table
- DuplicateAnalysis table
- CompressionJobs table
- DeletionSuggestions table

## Testing

```bash
# Run tests in all workspaces
npm test

# Run tests in specific workspace
cd backend && npm test
cd frontend && npm test
```

## Contributing Guidelines

1. Create a feature branch: `git checkout -b feature/amazing-feature`
2. Make your changes
3. Run linting: `npm run lint`
4. Run build: `npm run build`
5. Commit changes: `git commit -m 'Add amazing feature'`
6. Push to branch: `git push origin feature/amazing-feature`
7. Open a Pull Request

## Deployment

### Docker Support (Coming Soon)
- Dockerfile for backend service
- Docker Compose for multi-container setup

### Cloud Deployment (Coming Soon)
- AWS deployment configuration
- Google Cloud deployment configuration
- Vercel deployment for frontend

## Known Issues and Limitations

- Database implementation pending
- ML model training data and weights to be configured
- OAuth credentials required for development
- Maximum photo library size: 500,000 photos (initial MVP)

## Roadmap

### Phase 1: Core Setup (Current)
- [x] Project scaffolding
- [x] Authentication infrastructure
- [ ] Database setup
- [ ] Google Photos API integration

### Phase 2: Duplicate Detection (Next)
- [ ] ML model implementation
- [ ] Image analysis pipeline
- [ ] Duplicate matching algorithm
- [ ] UI for duplicate review

### Phase 3: Smart Suggestions
- [ ] EXIF data analysis
- [ ] Quality metrics calculation
- [ ] Suggestion engine
- [ ] Batch operations

### Phase 4: Compression
- [ ] Compression algorithm implementation
- [ ] Storage strategy optimization
- [ ] Progress tracking
- [ ] Compression reports

### Phase 5: Advanced Features
- [ ] Cloud storage integration
- [ ] Mobile application
- [ ] Advanced analytics
- [ ] Machine learning improvements

## Support & Contact

For issues or questions:
1. Check existing issues on GitHub
2. Create a new issue with detailed description
3. Contact: [email@example.com](mailto:email@example.com)

## License

MIT License - see LICENSE file for details

---

**Last Updated**: January 2026
**Version**: 1.0.0
