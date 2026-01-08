# Aurelius

A comprehensive Google Photos management service powered by AI. Aurelius helps you:

- **Detect Duplicates**: Identify similar and duplicate photos using advanced AI-based image analysis
- **Smart Suggestions**: Get intelligent recommendations on which photos to delete
- **Intelligent Compression**: Compress photos for long-term storage while preserving quality using similarity-aware algorithms

## Features

### Core Features
- **Google Photos Integration**: Seamlessly authenticate with Google and access your photo library
- **AI Image Similarity Detection**: Advanced deep learning models to identify visually similar images
- **Duplicate Photo Identification**: Find and suggest deletion of duplicate photos
- **Smart Compression**: Compress similar photos intelligently without losing important variations

### Architecture

```
aurelius/
├── backend/          # Node.js/Express API server
├── frontend/         # React web interface
├── shared/           # Shared types and utilities
├── docs/             # Documentation
└── .github/          # GitHub configuration
```

## Project Structure

### Backend (`backend/`)
- Express.js API server
- Google OAuth authentication
- Image similarity analysis service
- Compression algorithms
- Database models and queries

### Frontend (`frontend/`)
- React web application
- User authentication UI
- Photo gallery and comparison views
- Duplicate detection interface
- Compression management dashboard

### Shared (`shared/`)
- TypeScript type definitions
- Common utilities and helpers
- API contract definitions

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Google Cloud Console account with Photos Library API enabled

### Installation

```bash
# Install dependencies across all workspaces
npm install

# Set up environment variables
cp .env.example .env.local
```

### Development

```bash
# Start all services in development mode
npm run dev

# Backend runs on http://localhost:3000
# Frontend runs on http://localhost:3001
```

### Build

```bash
# Build all workspaces
npm run build
```

## Environment Variables

Create a `.env.local` file in the root directory:

```env
# Google OAuth
GOOGLE_CLIENT_ID=your_client_id
GOOGLE_CLIENT_SECRET=your_client_secret
GOOGLE_REDIRECT_URI=http://localhost:3000/auth/callback

# Database
DATABASE_URL=your_database_url

# AI/ML Services
TENSORFLOW_MODEL_PATH=path_to_models
```

## API Endpoints

### Authentication
- `POST /auth/google` - Google OAuth callback
- `GET /auth/logout` - Logout

### Photos
- `GET /api/photos` - List user's photos
- `GET /api/photos/:id` - Get photo details
- `POST /api/photos/sync` - Sync with Google Photos

### Analysis
- `POST /api/analysis/duplicates` - Analyze and find duplicates
- `GET /api/analysis/results/:id` - Get analysis results
- `POST /api/analysis/suggestions` - Get deletion suggestions

### Compression
- `POST /api/compression/analyze` - Analyze compression potential
- `POST /api/compression/compress` - Compress photos
- `GET /api/compression/status/:id` - Get compression status

## Technology Stack

### Backend
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL / MongoDB
- **Authentication**: OAuth 2.0 (Google)
- **AI/ML**: TensorFlow.js, OpenCV
- **Image Processing**: Sharp, ImageMagick

### Frontend
- **Framework**: React 18
- **Language**: TypeScript
- **UI Library**: React Material-UI or Tailwind CSS
- **State Management**: Redux Toolkit
- **HTTP Client**: Axios

### DevOps & Tools
- **Build**: vite or Webpack
- **Testing**: Jest, React Testing Library
- **Linting**: ESLint, Prettier
- **Containerization**: Docker (optional)

## Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit your changes (`git commit -m 'Add amazing feature'`)
3. Push to the branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## License

MIT License - see LICENSE file for details

## Roadmap

- [ ] Phase 1: Core authentication and Google Photos integration
- [ ] Phase 2: Image similarity analysis implementation
- [ ] Phase 3: Duplicate detection and suggestions
- [ ] Phase 4: Smart compression algorithms
- [ ] Phase 5: Advanced features (ML optimization, mobile app)

## Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

**Project Name**: Aurelius  
**Version**: 1.0.0  
**Last Updated**: January 2026
