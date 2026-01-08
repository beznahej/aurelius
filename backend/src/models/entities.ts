// User entity
export interface User {
  id: string;
  email: string;
  name: string;
  photo?: string;
  googleAccessToken: string;
  googleRefreshToken?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Photo entity
export interface Photo {
  id: string;
  userId: string;
  googlePhotoId: string;
  filename: string;
  url: string;
  thumbnailUrl?: string;
  size: number;
  mimeType: string;
  width: number;
  height: number;
  takenAt: Date;
  uploadedAt: Date;
  hash?: string;
  metadata?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

// Duplicate analysis result
export interface DuplicateAnalysis {
  id: string;
  userId: string;
  status: 'pending' | 'in_progress' | 'completed' | 'failed';
  photoIds: string[];
  results: DuplicateMatch[];
  startedAt: Date;
  completedAt?: Date;
  error?: string;
}

// Duplicate match
export interface DuplicateMatch {
  photoId1: string;
  photoId2: string;
  similarity: number; // 0-1
  reason: string;
}

// Compression analysis
export interface CompressionAnalysis {
  id: string;
  userId: string;
  photoIds: string[];
  totalSize: number;
  estimatedSavings: number;
  compressionRatio: number; // 0-1
  strategy: 'lossless' | 'lossy' | 'adaptive';
  status: 'pending' | 'in_progress' | 'completed';
  createdAt: Date;
}
