/**
 * Shared Types and Interfaces
 */

// User Types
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

// Photo Types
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

// Analysis Types
export interface DuplicateMatch {
  photoId1: string;
  photoId2: string;
  similarity: number; // 0-1
  reason: string;
}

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

// Compression Types
export type CompressionStrategy = 'lossless' | 'lossy' | 'adaptive';

export interface CompressionAnalysis {
  id: string;
  userId: string;
  photoIds: string[];
  totalSize: number;
  estimatedSavings: number;
  compressionRatio: number;
  strategy: CompressionStrategy;
  status: 'pending' | 'in_progress' | 'completed' | 'failed';
  createdAt: Date;
  completedAt?: Date;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}

export interface ApiError {
  error: string;
  status: number;
  details?: Record<string, any>;
}

// Pagination Types
export interface PaginationParams {
  page: number;
  pageSize: number;
  sort?: string;
  order?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
