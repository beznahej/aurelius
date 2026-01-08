import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

export const authService = {
  loginWithGoogle: () => {
    window.location.href = `${API_BASE_URL}/auth/google`;
  },

  logout: async () => {
    return api.get('/auth/logout');
  },

  getCurrentUser: async () => {
    return api.get('/auth/user');
  },
};

export const photoService = {
  getPhotos: async (page = 1) => {
    return api.get('/api/photos', { params: { page } });
  },

  getPhoto: async (id: string) => {
    return api.get(`/api/photos/${id}`);
  },

  syncPhotos: async () => {
    return api.post('/api/photos/sync');
  },
};

export const analysisService = {
  analyzeDuplicates: async (photoIds: string[]) => {
    return api.post('/api/analysis/duplicates', { photoIds });
  },

  getAnalysisResults: async (id: string) => {
    return api.get(`/api/analysis/results/${id}`);
  },

  getDeletionSuggestions: async (analysisId: string) => {
    return api.post('/api/analysis/suggestions', { analysisId });
  },
};

export const compressionService = {
  analyzeCompression: async (photoIds: string[]) => {
    return api.post('/api/compression/analyze', { photoIds });
  },

  compressPhotos: async (photoIds: string[], quality = 80, strategy = 'adaptive') => {
    return api.post('/api/compression/compress', {
      photoIds,
      quality,
      strategy,
    });
  },

  getCompressionStatus: async (jobId: string) => {
    return api.get(`/api/compression/status/${jobId}`);
  },
};

export default api;
