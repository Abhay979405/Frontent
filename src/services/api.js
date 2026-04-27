import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  }
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

// Authentication API
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  getProfile: () => api.get('/auth/me'),
};

// Exams API
export const examAPI = {
  getExams: (filters = {}) => api.get('/exams', { params: filters }),
  createExam: (examData) => api.post('/exams', examData),
  registerForExam: (examId) => api.post(`/exams/${examId}/register`),
  getMyExams: () => api.get('/exams/my-exams'),
};

// Notification API
export const notificationAPI = {
  getNotifications: () => api.get('/notifications'),
  markAsRead: (notificationId) => api.post(`/notifications/${notificationId}/read`),
  markAllAsRead: () => api.post('/notifications/mark-all-read'),
};

// Test/Health API (for development)
export const testAPI = {
  testConnection: () => api.get('/test'),
  healthCheck: () => api.get('/health'),
};

export const facultyAPI = {
  getMyCreatedExams: () => api.get('/faculty/my-created-exams'),
  updateExam: (examId, data) => api.put(`/faculty/exams/${examId}`, data),
  getExamStudents: (examId) => api.get(`/faculty/exams/${examId}/students`),
  exportAttendance: (examId) => api.get(`/faculty/exams/${examId}/export-attendance`, {
    responseType: 'blob'
  }),
};

export default api;